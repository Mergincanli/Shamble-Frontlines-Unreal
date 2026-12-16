(fn `UserConstructionScript`
  ; The pad: LengthCm along the actor's X, WidthCm across (SM_Plane is 100 x 100 cm), 2 cm above the ground
  (`SceneComponent.SetRelativeScale3D` (`self.Pad`) (`KismetMathLibrary.MakeVector` (/ (`self.LengthCm`) 100.0) (/ (`self.WidthCm`) 100.0) 1.0))
  ; The label: the team's letter and the spot's number, A1 = team A's first spot (in the base), A3 = its third (on the plateau)
  (`TextRenderComponent.K2_SetText` (`self.Label`) (`KismetTextLibrary.Conv_StringToText` (`KismetStringLibrary.Concat_StrStr` (select `/Game/Shamble/Core/E_Team` (`self.Team`) :`NewEnumerator0` "A" :`NewEnumerator1` "B" :`NewEnumerator2` "C") (select `/Game/Shamble/Core/HarvesterSpot/E_HarvesterSpotKind` (`self.Kind`) :`NewEnumerator0` "1" :`NewEnumerator1` "2" :`NewEnumerator2` "3"))))
  (`SceneComponent.SetVisibility` (`self.Label`) (`self.bShowLabel`) false))
