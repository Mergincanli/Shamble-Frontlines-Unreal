# Menu task, 15 Dec 2026: fresh reload of the assets that change, IA_Menu, IMC_Default keys, WBP_GameMenu layout.
import unreal, json, os, datetime

out = {}
root = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/Content/'
touch = ['/Game/Shamble/Core/Input/IMC_Default', '/Game/Shamble/Core/BP_ThirdPersonPlayerController', '/Game/Shamble/Core/BP_ThirdPersonCharacter']

# 1. Fresh from disk
dirty = [p.get_name() for p in list(unreal.EditorLoadingAndSavingUtils.get_dirty_content_packages()) + list(unreal.EditorLoadingAndSavingUtils.get_dirty_map_packages())]
out['dirty_before'] = dirty
out['file_times'] = {t: datetime.datetime.fromtimestamp(os.path.getmtime(root + t[len('/Game/'):] + '.uasset')).strftime('%Y-%m-%d %H:%M') for t in touch}
pkgs = []
for t in touch:
    unreal.load_asset(t)
    p = unreal.find_package(t) if hasattr(unreal, 'find_package') else None
    if p is None:
        p = unreal.load_package(t)
    pkgs.append(p)
try:
    r = unreal.EditorLoadingAndSavingUtils.reload_packages(pkgs, unreal.ReloadPackagesInteractionMode.ASSUME_POSITIVE)
    out['reload'] = str(r)
except Exception as e:
    out['reload'] = 'ERR ' + str(e)[:200]

at = unreal.AssetToolsHelpers.get_asset_tools()
eal = unreal.EditorAssetLibrary

# 2. IA_Menu
ia_path = '/Game/Shamble/Core/Input/Actions/IA_Menu'
if eal.does_asset_exist(ia_path):
    ia = unreal.load_asset(ia_path)
else:
    ia = at.create_asset('IA_Menu', '/Game/Shamble/Core/Input/Actions', unreal.InputAction, None)
out['ia'] = ia.get_path_name() if ia else None
out['ia_value_type'] = str(ia.get_editor_property('value_type'))

# 3. Escape and P in IMC_Default
imc = unreal.load_asset('/Game/Shamble/Core/Input/IMC_Default')
def mapped():
    res = []
    for m in imc.get_editor_property('default_key_mappings').get_editor_property('mappings'):
        a = m.get_editor_property('action')
        res.append((a.get_name() if a else None, str(m.get_editor_property('key').get_editor_property('key_name'))))
    return res
have = mapped()
for keyname in ['Escape', 'P']:
    if ('IA_Menu', keyname) not in have:
        k = unreal.Key()
        k.set_editor_property('key_name', keyname)
        imc.map_key(ia, k)
out['imc_after'] = [m for m in mapped() if m[0] == 'IA_Menu']

# 4. WBP_GameMenu layout
ws = unreal.get_editor_subsystem(unreal.WidgetBlueprintEditorSubsystem)
wbp_path = '/Game/Shamble/UI/Menu/WBP_GameMenu'
if eal.does_asset_exist(wbp_path):
    out['wbp'] = 'exists'
else:
    wbp = ws.create_widget_blueprint('/Game/Shamble/UI/Menu', 'WBP_GameMenu', unreal.UserWidget)
    W = {}
    def add(cls, name, parent):
        info = ws.create_and_add_widget(wbp, cls, name, parent, -1)
        W[name] = info
        return info
    def text(tb, s, size, col):
        tb.set_editor_property('text', unreal.Text(s))
        f = tb.get_editor_property('font')
        f.set_editor_property('size', size)
        tb.set_editor_property('font', f)
        tb.set_editor_property('color_and_opacity', unreal.SlateColor(col))
    WHITE = unreal.LinearColor(1.0, 1.0, 1.0, 1.0)
    DARK = unreal.LinearColor(0.02, 0.02, 0.02, 1.0)

    rootw = add(unreal.CanvasPanel, 'Root', None).widget
    panel = add(unreal.Border, 'Panel', rootw)
    pw = panel.widget
    pw.set_editor_property('brush_color', unreal.LinearColor(0.0, 0.0, 0.0, 0.7))
    pw.set_editor_property('padding', unreal.Margin(32.0, 24.0, 32.0, 24.0))
    ps = panel.slot
    ps.set_anchors(unreal.Anchors(minimum=unreal.Vector2D(0.5, 0.5), maximum=unreal.Vector2D(0.5, 0.5)))
    ps.set_alignment(unreal.Vector2D(0.5, 0.5))
    ps.set_position(unreal.Vector2D(0.0, 0.0))
    ps.set_auto_size(True)
    box = add(unreal.VerticalBox, 'PanelBox', pw).widget
    title = add(unreal.TextBlock, 'Title', box)
    text(title.widget, 'Menu', 30, WHITE)
    title.slot.set_padding(unreal.Margin(0.0, 0.0, 0.0, 16.0))
    title.slot.set_horizontal_alignment(unreal.HorizontalAlignment.H_ALIGN_CENTER)

    main = add(unreal.VerticalBox, 'MainPage', box).widget
    for bname, label in [('ResumeButton', 'Resume'), ('OptionsButton', 'Options'), ('MainMenuButton', 'Main Menu')]:
        b = add(unreal.Button, bname, main)
        b.slot.set_padding(unreal.Margin(0.0, 6.0, 0.0, 6.0))
        b.slot.set_horizontal_alignment(unreal.HorizontalAlignment.H_ALIGN_FILL)
        t = add(unreal.TextBlock, bname.replace('Button', 'Text'), b.widget)
        text(t.widget, label, 22, DARK)
        t.widget.set_editor_property('justification', unreal.TextJustify.CENTER)
    later = add(unreal.TextBlock, 'ComingLaterText', main)
    text(later.widget, 'Coming later', 20, WHITE)
    later.slot.set_padding(unreal.Margin(0.0, 10.0, 0.0, 0.0))
    later.slot.set_horizontal_alignment(unreal.HorizontalAlignment.H_ALIGN_CENTER)
    later.widget.set_editor_property('visibility', unreal.SlateVisibility.COLLAPSED)

    opt = add(unreal.VerticalBox, 'OptionsPage', box).widget
    opt.set_editor_property('visibility', unreal.SlateVisibility.COLLAPSED)
    lab = add(unreal.TextBlock, 'GraphicsLabel', opt)
    text(lab.widget, 'Graphics Quality', 22, WHITE)
    lab.slot.set_padding(unreal.Margin(0.0, 0.0, 0.0, 10.0))
    row = add(unreal.HorizontalBox, 'QualityRow', opt).widget
    for bname, label in [('LowButton', 'Low'), ('MediumButton', 'Medium'), ('HighButton', 'High'), ('UltraButton', 'Ultra')]:
        b = add(unreal.Button, bname, row)
        b.slot.set_padding(unreal.Margin(4.0, 0.0, 4.0, 0.0))
        t = add(unreal.TextBlock, bname.replace('Button', 'Text'), b.widget)
        text(t.widget, label, 20, DARK)
    back = add(unreal.Button, 'BackButton', opt)
    back.slot.set_padding(unreal.Margin(0.0, 16.0, 0.0, 0.0))
    back.slot.set_horizontal_alignment(unreal.HorizontalAlignment.H_ALIGN_FILL)
    bt = add(unreal.TextBlock, 'BackText', back.widget)
    text(bt.widget, 'Back', 22, DARK)
    bt.widget.set_editor_property('justification', unreal.TextJustify.CENTER)

    for n in ['MainPage', 'OptionsPage', 'ComingLaterText', 'ResumeButton', 'OptionsButton', 'MainMenuButton', 'LowButton', 'MediumButton', 'HighButton', 'UltraButton', 'BackButton']:
        ws.toggle_widget_as_variable(wbp, W[n].widget, True, True)
    ok = ws.compile_widget_blueprint(wbp)
    out['wbp'] = wbp.get_path_name()
    out['compile'] = str(ok)
    out['widgets'] = [n for n in W]

RESULT = json.dumps(out)
