# Map 01 blockout: the one-time steps that made the level, as they were run on 16 December 2026 (build_map01.py does the rest).
# 1. With Lvl_Design_01 open: its seven look actors copied as text (the editor's Edit > Copy) and kept in look_actors.t3d:
#    DirectionalLight, SkyLight, SkyAtmosphere, VolumetricCloud, ExponentialHeightFog (folder Lighting),
#    PPV_ComicLook and PostProcessVolume (folder Look). Nothing in Lvl_Design_01 changed; it was not saved.
# 2. The new level without World Partition, then the text pasted into it (Edit > Paste): same labels, folders and values.
# 3. World Settings > GameMode Override = BP_StartTagGameMode (Play starts at the Player Start tagged TeamC).
import unreal, os
D = 'D:/Unreal Engine/Projects/Project DingerDoot/ShambleFrontlinesUnreal/docs/tools/map01_1216/'
P = '/Game/Shamble/Maps/Lvl_Map01_Blockout'
eas = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_editor_world()
if not os.path.exists(D + 'look_actors.t3d'):                       # step 1 (needs Lvl_Design_01 open)
    acts = [a for a in eas.get_all_level_actors() if str(a.get_folder_path()) in ('Lighting', 'Look') and a.get_actor_label() != 'PPV_Vision']
    eas.select_nothing(); eas.set_selected_level_actors(acts)
    unreal.SystemLibrary.execute_console_command(w, 'EDIT COPY')
    open(D + 'look_actors.t3d', 'w', encoding='utf-8', newline='').write(unreal.SystemLibrary.clipboard_paste())
if not unreal.EditorAssetLibrary.does_asset_exist(P):               # step 2
    unreal.get_editor_subsystem(unreal.LevelEditorSubsystem).new_level(P, False)
    w = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_editor_world()
    unreal.SystemLibrary.clipboard_copy(open(D + 'look_actors.t3d', encoding='utf-8').read())
    eas.select_nothing()
    unreal.SystemLibrary.execute_console_command(w, 'EDIT PASTE')
w.get_world_settings().set_editor_property('default_game_mode', unreal.load_class(None, '/Game/Shamble/Core/BP_StartTagGameMode.BP_StartTagGameMode_C'))   # step 3
