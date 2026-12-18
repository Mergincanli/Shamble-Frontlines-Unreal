# Protect an approved revision

Work from saved copies. Compare the same file type and processing stage on each side. Resolve the real production path from the latest delivery, then enumerate the entire affected family, including variants and attachments. A short proof list may omit other uses of the same shader. Preserve the requested scope.

From the skill directory use a matching Blender build on each side, one scene per process. Choose fresh output filenames.

~~~sh
blender -b --disable-autoexec "Old.blend" --python-exit-code 1 --python scripts/check_revision.py -- snapshot inventory.json --out old.json
blender -b --disable-autoexec "New.blend" --python-exit-code 1 --python scripts/check_revision.py -- snapshot inventory.json --out new.json
python scripts/check_revision.py compare old.json new.json --out differences.json
~~~

[check_revision.py](../scripts/check_revision.py) accepts the [main inventory](../AUDIT.md). Use `include_prefixes` to detect assets accidentally left out. It fingerprints world transforms, local positions, indexed loops and faces, corner normals, ordered UV layers and their values, colour attributes, sections, ordered material names, triangles and named UCX geometry on all listed levels. Set `collision_base` for a nonstandard UCX base. Add `"protect_files":{"atlas":"textures/base.png"}` to the inventory to hash selected files relative to the inventory. Use stable keys and distinct inventories to compare files at different locations. The tool reads visible evaluated meshes and hidden baked geometry. Enable hidden driven objects before capturing.

Any unexpected difference returns a failure, even a harmless reorder. Review changed paths individually. Byte checks do not measure visual similarity. If a change is approved pass `--contract changes.json` with exact expected outcomes. Example for three new channels and a renamed material on one level follows.

~~~json
{
  "append_uv":{"Plant":["Local","Normal","Tag"]},
  "replace":[{"path":["assets","Plant","levels",0,"slots",0],"before":"Old","after":"New"}]
}
~~~

`append_uv` verifies the exact suffix on every render level while protecting existing channels. Validate new values separately against the shader and [stable variation rules](repetition.md). `replace` matches a single changed value by path and both endpoints. Unused permissions fail. Do not blanket-exclude an entire mesh, material or UV set to obtain a pass.

## Engine side

The same compare command accepts two nonempty JSON objects. Export equivalent records keyed by stable asset paths from fresh loads, with ordered slots, LOD screens, build flags, collision responses and shapes, lightmap index, texture settings, placements and protected actor file hashes. Match source and render corners to a common reference within the importer’s measured tolerances. Compare records for the same representation after normalising legitimate rounding only. Keep changing capture IDs and timestamps outside those records. Verify scope against the inventory on both sides. A matching slot name alone cannot detect a material graph edit. Track graphs, compiled results, settings or protected packages independently.

Test in isolation first. Read the editor dirty list, refresh only clean targets when authorised, and save only the requested assets. Compare the resulting package set and reopen. A hash can tell you a file changed. Inspect the specific difference before deciding whether to fix it.
