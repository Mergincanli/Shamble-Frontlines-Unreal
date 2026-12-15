(fn `GetShotLine`
  ; BPI_ShotLine, for the aim line: the middle of the pellet fan. From the muzzle bone along ShotPitchDeg and ShotYawDeg (the gun limits are already in them), to as far as its Target, PelletRangeCm long. No wall check: the Hornet's shots have none
  (if (not (`KismetSystemLibrary.IsValid` (`self.Rider`)))
    (return false (0.0 0.0 0.0) (0.0 0.0 0.0) 0.0 false (0.0 0.0 0.0)))
  (return true (`SceneComponent.GetSocketLocation` (`self.Mesh`) "muzzle") (+ (`SceneComponent.GetSocketLocation` (`self.Mesh`) "muzzle") (* (`KismetMathLibrary.GetForwardVector` (`KismetMathLibrary.MakeRotator` 0.0 (`self.ShotPitchDeg`) (`self.ShotYawDeg`))) (`KismetMathLibrary.FMax` (`KismetMathLibrary.Vector_Distance` (`self.Target`) (`SceneComponent.GetSocketLocation` (`self.Mesh`) "muzzle")) 100.0))) (`self.PelletRangeCm`) false (0.0 0.0 0.0)))
