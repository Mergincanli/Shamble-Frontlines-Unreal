(event `self.BlueprintUpdateAnimation`
  (params (DeltaTimeX :type "Float (single-precision)"))
  ; Every frame: read the four angles BP_Hornet works out (wheel, lean, gun turn, gun nod) and turn them into bone rotations. Axes and signs were found in Play: HORNET.md, "Bone axes"
  (bind (_h _ok) (cast `/Game/Shamble/Vehicles/Empire/Hornet/BP_Hornet` (`self.TryGetPawnOwner`) :!pure true))
  (if _ok
    (set `self.WheelRot` (`KismetMathLibrary.MakeRotator` 0.0 (- 0.0 (`/Game/Shamble/Vehicles/Empire/Hornet/BP_Hornet.WheelRollDeg` _h)) 0.0))
    (set `self.ChassisRot` (`KismetMathLibrary.MakeRotator` 0.0 0.0 (- 0.0 (`/Game/Shamble/Vehicles/Empire/Hornet/BP_Hornet.LeanDeg` _h))))
    (set `self.TurnRot` (`KismetMathLibrary.MakeRotator` 0.0 (`/Game/Shamble/Vehicles/Empire/Hornet/BP_Hornet.GunYawDeg` _h) 0.0))
    (set `self.NodRot` (`KismetMathLibrary.MakeRotator` 0.0 (`/Game/Shamble/Vehicles/Empire/Hornet/BP_Hornet.GunNodDeg` _h) 0.0))))
