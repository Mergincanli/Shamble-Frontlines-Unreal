// Offline recipes and cost probes. Resolve dependencies from the scratch working
// directory, never install or write to the skill. See references/treegen-tools.md.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
import {parseArgs} from 'node:util';
import assert from 'node:assert/strict';

const {values:arg}=parseArgs({options:{
  out:{type:'string'},tree:{type:'string'},seed:{type:'string'},
  recipe:{type:'string'},paint:{type:'boolean'},list:{type:'boolean'},help:{type:'boolean'}
}});
if(arg.help) {
  console.log('grow.mjs --list | --out NEW [--tree Poplar|Birch|Oak|Pine --seed N] [--paint] | --out NEW --recipe recipe.json [--seed N]');
  process.exit(0);
}
const req=createRequire(path.join(process.cwd(),'probe.cjs'));
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''));
function pinned(name,version){
  const root=path.dirname(path.dirname(req.resolve(name)));
  const pkg=read(path.join(root,'package.json'));
  assert.equal(pkg.name,name);
  assert.equal(pkg.version,version,'Expected '+name+'@'+version);
  return root;
}
const ver='2.30.0',mod=pinned('threejs-tree-gen',ver);
pinned('three','0.187.0');
const {assetKind,createTree,getLeafTransforms,grow,rules,planTreeLODs,createMeshLOD}
  =await import(pathToFileURL(path.join(mod,'src/index.js')));
const names=Object.keys(assetKind).filter(k=>['tree','shrub'].includes(assetKind[k])).sort();
const profiles=read(fileURLToPath(new URL('../../examples/treegen.json',import.meta.url)));
const packed=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength);
const out=path.resolve(arg.out||'.'),file=p=>path.join(out,p);
const json=(p,data)=>fs.writeFileSync(file(p),JSON.stringify(data,null,2)+'\n',{flag:'wx'});
const lod={profile:'game',count:4,system:'none',format:'glb'};
function probe(key,input) {
  const applied=rules({...input,resolution:128});
  const effectiveControls=Object.fromEntries([...new Set([...Object.keys(input),'resolution'])].map(k=>[k,applied[k]]));
  const adjustedKeys=Object.keys(input).filter(k=>input[k]!==applied[k]);
  if(adjustedKeys.length)console.log(key,'adjusted controls',adjustedKeys.join(', '));
  const t=createTree({...input,resolution:128});
  const full=t.stats.triangles;
  const levels=planTreeLODs(t,lod).levels.map(l=>{
    const mesh=l.factor===1?t:createMeshLOD(t,l.factor);
    const [wood,foliage]=mesh.children.map(o=>o.geometry.index.count/3);
    assert.equal(wood+foliage,l.triangles);
    const leaves=getLeafTransforms(mesh);
    assert.equal(new Set(leaves.map(v=>v.id)).size,leaves.length);
    if(mesh!==t)mesh.dispose();
    return {level:l.level,factor:l.factor,triangles:l.triangles,wood,foliage,leaves};
  });
  t.dispose();
  const project={kind:'treegen-plant',version:1,...input,lod};
  json(key+'.project.json',project);
  fs.writeFileSync(file(key+'.leaves.json'),JSON.stringify({
    version:1,species:input.species,seed:input.seed,profile:lod.profile,space:'tree-local',
    units:'metres',quaternionOrder:'xyzw',sizeOrder:['width','length'],levels
  }),{flag:'wx'});
  const counts=levels.map(({leaves,...row})=>({...row,records:leaves.length}));
  console.log(input.species,input.seed,'full',full,'Game',counts.map(l=>l.triangles).join('/'));
  return {input,effectiveControls,adjustedKeys,full,game:counts};
}
function run(){
  if(arg.list){console.log(names.join('\n'));return;}
  assert(arg.out?.trim(),'Supply --out with a new directory');
  assert(arg.recipe===undefined||arg.recipe.trim(),'Supply a JSON recipe path');
  assert(!arg.recipe||(!arg.tree&&!arg.paint),'Custom recipes are for source measurements and attachment export only');
  if(arg.tree!==undefined)assert(Object.hasOwn(profiles,arg.tree),'Unknown profile');
  if(arg.seed!==undefined)assert((arg.tree||arg.recipe)&&/^\d+$/.test(arg.seed),'A seed override needs --tree or --recipe and an integer');
  const paint=arg.paint?createRequire(import.meta.url)('./paint.cjs'):null;
  const jobs=arg.recipe?{Source:read(arg.recipe)}:structuredClone(profiles);
  const target=arg.recipe?'Source':arg.tree;
  if(arg.seed!==undefined)jobs[target].seed=Number(arg.seed);
  for(const input of Object.values(jobs)){
    assert(names.includes(input?.species),'Unknown tree or shrub. Use --list for exact names.');
    assert(Number.isSafeInteger(input.seed)&&input.seed>=0&&input.seed<=999999,'Use seed 0..999999');
    const base=rules({species:input.species});
    for(const [k,v] of Object.entries(input)) {
      if(k==='species')continue;
      assert(Object.hasOwn(base,k)&&(typeof v===typeof base[k]||(base[k]===null&&typeof v==='number'))&&
        ((typeof v==='number'&&Number.isFinite(v))||['string','boolean'].includes(typeof v)),
        'Use simple TreeGen recipe controls only. Check '+k);
    }
  }
  fs.mkdirSync(out); // exclusive, parent must already exist
  const report={treegen:ver,three:'0.187.0',node:process.version,builder:paint?'shamble-4-v1':null,
    probeResolution:128,source:{}};
  for(const [key,input] of Object.entries(jobs)){
    if(!paint&&arg.tree&&arg.tree!==key)continue;
    report.source[key]=probe(key,input);
    if(paint){
      treeRecipe(key,input);
      // Lock the atlas to the default seeds so a shape change cannot retint a family.
      const t=createTree({...profiles[key],resolution:512});
      picture(t,key);
      t.dispose();
    }
  }
  if(paint){
    for(const d of ['Checks','Art','Views'])fs.mkdirSync(file(d));
    paint(out);
  }
  json('summary.json',report);
}

const xyz=v=>[v[0],-v[2],v[1]];
function treeRecipe(key,input) {
 const recipe=rules(input);
 const {wood:w,foliage:fol,leaves}=grow(recipe),{lodGrids:g,rigLinks:l,attributes:{position:p},branchLayout:b}=w;
 // Branch tables are internal to the v2.30.0 release. Keep all indexing here.
 assert.equal(g.length,l.length);assert.equal(g.length%3,0);
 const branches=[];let cursor=0;
 for(let j=0;j<g.length;j+=3){
  let [n,m,level]=g.subarray(j,j+3),[parent,at,extra]=l.subarray(j,j+3);
  assert(m>=3 && n>=1);
  let knots=[];
  for(let i=0;i<=n;i++){
    let o=[0,0,0];
    const ring=Array.from({length:m},(_,k)=>{
      const index=(cursor+i*(m+1)+k)*3;
      let v=xyz(p.array.subarray(index,index+3)); for(let d=0;d<3;d++)o[d]+=v[d]/m;
      return v;
    });
    let r=ring.reduce((s,v)=>s+Math.hypot(...v.map((q,d)=>q-o[d])),0)/m;
    knots.push([...o,r]);
  }
  branches.push({id:j/3,level,parent,at,extra,knots});cursor+=(m+1)*(n+1);
 }
 assert(cursor<=p.count);
 const shoots=getLeafTransforms({wood:w,foliage:fol,leaves}).map((v,i)=>[v.id,fol.rigLinks[2*i],...xyz(v.position),...v.size]);
 assert(shoots.length && shoots.length===leaves);
 const body={name:key,version:ver,recipe,space:'metres, +Z up',tree:branches[0],paths:branches.slice(b.first,b.end),shoots};
 fs.writeFileSync(file(key+'.skeleton.json'),JSON.stringify(body));
}
function picture(t,key) {
 // Store raw DataTexture in the original Y order, row 0 is the bottom.
 for(const role of ['leaf','bark']){
  const {width,height,data}=t.maps[role].albedo.image;
  assert.equal(width,height);assert.equal(width*height*4,data.length);
  fs.writeFileSync(file(key+'_'+role+'.rgba'),packed(data));
 }
}

run();
