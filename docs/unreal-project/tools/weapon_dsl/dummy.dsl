(event `self.ReceiveBeginPlay`
  ; Start: full health, and a material of its own so this dummy can flash without the others
  (set `self.Health` (`self.MaxHealth`))
  (bind _returnvalue (`PrimitiveComponent.CreateDynamicMaterialInstance` (`self.Body`) 0 null "None"))
  (set `self.BodyMaterial` _returnvalue))

(event `self.ReceiveAnyDamage`
  (params (Damage :type "Float (single-precision)") (DamageType :type "DamageType Object Reference") (InstigatedBy :type "Controller Object Reference") (DamageCauser :type "Actor Object Reference"))
  ; 1 Hits only count while it stands
  (if (not (`self.bDown`))
    ; 2 Lose health
    (set `self.Health` (- (`self.Health`) Damage))
    ; 3 Flash: glow for FlashTimeS
    (`MaterialInstanceDynamic.SetScalarParameterValue` (`self.BodyMaterial`) "Flash" 1.0)
    (bind _returnvalue (`KismetSystemLibrary.K2_SetTimerDelegate` (delegate `EndFlash`) (`self.FlashTimeS`)))
    (set `self.TH_Flash` _returnvalue)
    ; 4 Show the damage as a number above the head, turned to the camera, for DamageTextTimeS
    (`TextRenderComponent.K2_SetText` (`self.DamageText`) (`KismetTextLibrary.Conv_DoubleToText` Damage "HalfToEven" false true 1 324 0 0))
    (`SceneComponent.K2_SetWorldRotation` (`self.DamageText`) (`KismetMathLibrary.FindLookAtRotation` (`SceneComponent.K2_GetComponentLocation` (`self.DamageText`)) (`PlayerCameraManager.GetCameraLocation` (`GameplayStatics.GetPlayerCameraManager` 0))) false false)
    (`SceneComponent.SetVisibility` (`self.DamageText`) true false)
    (bind _returnvalue_2 (`KismetSystemLibrary.K2_SetTimerDelegate` (delegate `HideDamageText`) (`self.DamageTextTimeS`)))
    (set `self.TH_DamageText` _returnvalue_2)
    ; 5 At 0 health: drop flat, stop blocking shots, and stand up again after RespawnTimeS
    (if (<= (`self.Health`) 0.0)
      (set `self.bDown` true)
      (`SceneComponent.K2_SetRelativeLocationAndRotation` (`self.Body`) (0.0 0.0 30.0) (`KismetMathLibrary.MakeRotator` 0.0 90.0) false false)
      (`PrimitiveComponent.SetCollisionEnabled` (`self.Body`) "NoCollision")
      (bind _returnvalue_3 (`KismetSystemLibrary.K2_SetTimerDelegate` (delegate `StandUp`) (`self.RespawnTimeS`)))
      (set `self.TH_Respawn` _returnvalue_3))))

(event `EndFlash`
  ; FlashTimeS is over: stop glowing
  (`MaterialInstanceDynamic.SetScalarParameterValue` (`self.BodyMaterial`) "Flash" 0.0))

(event `HideDamageText`
  ; DamageTextTimeS is over: hide the number
  (`SceneComponent.SetVisibility` (`self.DamageText`) false false))

(event `StandUp`
  ; RespawnTimeS is over: upright, solid and at full health again
  (`SceneComponent.K2_SetRelativeLocationAndRotation` (`self.Body`) (0.0 0.0 90.0) (`KismetMathLibrary.MakeRotator` 0.0) false false)
  (`PrimitiveComponent.SetCollisionEnabled` (`self.Body`) "QueryAndPhysics")
  (set `self.Health` (`self.MaxHealth`))
  (set `self.bDown` false))

(fn `UserConstructionScript`)
