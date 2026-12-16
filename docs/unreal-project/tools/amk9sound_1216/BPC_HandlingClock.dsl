(event `self.ReceiveTick`
  (params (DeltaSeconds :type "Float (single-precision)"))
  ; Every frame while running: the clock reads the game time (BaseClockS + time since BaseTimeS, times Rate), and every event it has reached fires (FireDue). A change of Rate moves everything still to come
  (if (`self.bRunning`)
    (set `self.ClockS` (+ (`self.BaseClockS`) (* (- (`GameplayStatics.GetTimeSeconds`) (`self.BaseTimeS`)) (`self.Rate`))))
    (`self.FireDue`)))

(fn `StartClock`
  (params (Names :type "Array of Name") (Times :type "Array of Float (double-precision)") (Rounds :type "Array of Integer") (NewRate :type "Float (double-precision)"))
  ; Start a list of named events: Times in seconds at rate 1, in order. Events at 0 fire at once, in this frame
  (set `self.EventNames` Names)
  (set `self.EventTimes` Times)
  (set `self.EventRounds` Rounds)
  (set `self.Rate` NewRate)
  (set `self.ClockS` 0.0)
  (set `self.BaseClockS` 0.0)
  (set `self.BaseTimeS` (`GameplayStatics.GetTimeSeconds`))
  (set `self.NextIndex` 0)
  (set `self.StartTimeS` (`GameplayStatics.GetTimeSeconds`))
  (set `self.bRunning` true)
  (`self.FireDue`))

(fn `SetRate`
  (params (NewRate :type "Float (double-precision)"))
  ; From now on the clock runs at NewRate: everything still to come moves with it. The clock is re-based at this moment, so nothing already passed moves
  (set `self.BaseClockS` (+ (`self.BaseClockS`) (* (- (`GameplayStatics.GetTimeSeconds`) (`self.BaseTimeS`)) (`self.Rate`))))
  (set `self.BaseTimeS` (`GameplayStatics.GetTimeSeconds`))
  (set `self.ClockS` (`self.BaseClockS`))
  (set `self.Rate` NewRate))

(fn `JumpTo`
  (params (EventName :type Name))
  ; Skip ahead to the next event with this name: the events in between never fire. It fires at once
  (if (`self.bRunning`)
    (for (_name _i) (`self.EventNames`)
      (if (and (>= _i (`self.NextIndex`)) (== _name EventName))
        (set `self.NextIndex` _i)
        (set `self.ClockS` (`KismetArrayLibrary.Array_Get` (`self.EventTimes`) _i))
        (set `self.BaseClockS` (`self.ClockS`))
        (set `self.BaseTimeS` (`GameplayStatics.GetTimeSeconds`))
        (`self.FireDue`)
        (break)))))

(fn `StopClock`
  ; Stop: nothing more fires
  (set `self.bRunning` false))

(fn `FireDue`
  ; Fire every event the clock has reached, in order: OnClockEvent (name, round, seconds since StartClock). A listener may jump or stop the clock while this runs; only the event at NextIndex can fire. After the last one the clock stops
  (for (_name _i) (`self.EventNames`)
    (if (and (`self.bRunning`) (== _i (`self.NextIndex`)) (<= (`KismetArrayLibrary.Array_Get` (`self.EventTimes`) _i) (+ (`self.ClockS`) 0.0001)))
      (set `self.NextIndex` (+ _i 1))
      (if (>= (`self.NextIndex`) (`KismetArrayLibrary.Array_Length` (`self.EventNames`)))
        (set `self.bRunning` false))
      (`self.OnClockEvent` _name (`KismetArrayLibrary.Array_Get` (`self.EventRounds`) _i) (- (`GameplayStatics.GetTimeSeconds`) (`self.StartTimeS`))))))
