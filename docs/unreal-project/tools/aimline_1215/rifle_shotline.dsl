(fn `GetShotLine`
  ; BPI_ShotLine, for the aim line (BP_AimLine): the shot's own line, from the same values as Fire. The Muzzle socket; the point the shot flies through (ShotTarget, or straight ahead without one, as box 4); RangeCm; and the wall check from his chest (box 3)
  (if (not (`KismetSystemLibrary.IsValid` (`self.Soldier`)))
    (return false (0.0 0.0 0.0) (0.0 0.0 0.0) 0.0 false (0.0 0.0 0.0)))
  (return true (`SceneComponent.GetSocketLocation` (`self.Mesh`) "Muzzle") (select `bool` (`self.bHasShotTarget`) :`true` (`self.ShotTarget`) :`false` (+ (`SceneComponent.GetSocketLocation` (`self.Mesh`) "Muzzle") (* (`SceneComponent.GetForwardVector` (`self.Mesh`)) 100.0))) (`self.RangeCm`) true (+ (`Actor.K2_GetActorLocation` (`self.Soldier`)) (0.0 0.0 30.0))))
