(fn `SetAmmo`
  (params (Rounds :type Integer) (Magazine :type Integer))
  ; "4 / 5": rounds in the rifle / a full magazine. Temporary, for testing
  (`TextBlock.SetText` (`self.AmmoText`) (`KismetTextLibrary.Conv_StringToText` (`KismetStringLibrary.BuildString_Int` (`KismetStringLibrary.BuildString_Int` "" "" Rounds " / ") "" Magazine ""))))
