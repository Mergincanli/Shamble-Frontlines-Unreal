(fn `ChoosePlayerStart`
  (params (Player :type "Controller Object Reference"))
  (returns (ReturnValue :type "Actor Object Reference"))
  ; Play starts at the Player Start whose Player Start Tag is StartTag (TeamC on Map 01). The other starts stay unused for now
  (bind _starts (`GameplayStatics.GetAllActorsOfClass` "/Script/Engine.PlayerStart"))
  (for _start _starts
    (if (== (`PlayerStart.PlayerStartTag` _start) (`self.StartTag`))
      (return _start)))
  ; None has that tag: Unreal's own choice (a random free Player Start)
  (return (`parent.ChoosePlayerStart` Player)))
