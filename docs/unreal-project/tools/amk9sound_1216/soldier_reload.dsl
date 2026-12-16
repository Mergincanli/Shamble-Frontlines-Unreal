(event `EnhancedInput|/Game/Shamble/Core/Input/Actions/IA_Reload`
  (params (ActionValue :type Boolean) (ElapsedSeconds :type "Float (double-precision)") (TriggeredSeconds :type "Float (double-precision)") (InputAction :type "InputAction Object Reference" :default "/Game/Shamble/Core/Input/Actions/IA_Reload.IA_Reload"))
  (:`Started`
    ; R: the rifle reloads (during a reload: the test hook). In a vehicle his Weapon is empty, so nothing happens
    (if (`KismetSystemLibrary.IsValid` (`self.Weapon`))
      (`/Game/Shamble/Weapons/AMK9/BP_Weapon_AMK9.RequestReload` (`self.Weapon`)))))
