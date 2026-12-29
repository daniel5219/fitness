import Toybox.Lang;
import Toybox.WatchUi;
import Toybox.Timer;
import Toybox.Activity;
import Toybox.System;
import Toybox.ActivityRecording;

// Ein laufendes Training auf der Uhr
class Workout {
    var r;              // Routine aus dem Plan
    var ei = 0;         // Übung
    var si = 0;         // Satz
    var kg = 0.0;
    var reps = 0;
    var focus = 0;      // 0 = Gewicht, 1 = Wiederholungen
    var res = [];       // erledigte Sätze je Übung
    var startMs;
    var rec = null;
    var hrSum = 0;
    var hrN = 0;
    var restLen = 90;
    var restEnd = 0;
    var timer;

    function initialize(routine, rest) {
        r = routine;
        restLen = rest != null && rest > 0 ? rest : 90;
        startMs = nowMs();
        var ex = r["ex"];
        for (var i = 0; i < ex.size(); i++) {
            res.add([]);
        }
        loadSet();
        if (Toybox has :ActivityRecording) {
            rec = ActivityRecording.createSession({
                :name => r["name"],
                :sport => Activity.SPORT_TRAINING,
                :subSport => Activity.SUB_SPORT_STRENGTH_TRAINING
            });
            rec.start();
        }
        timer = new Timer.Timer();
        timer.start(method(:tick), 1000, true);
    }

    function ex() {
        return r["ex"][ei];
    }

    function exCount() {
        return r["ex"].size();
    }

    function setCount() {
        var s = ex()["s"];
        return s != null && s > 0 ? s.toNumber() : 3;
    }

    function type() {
        var t = ex()["t"];
        return t == null ? "w" : t;
    }

    function loadSet() {
        var e = ex();
        var done = res[ei];
        if (done.size() > 0) {
            var last = done[done.size() - 1];
            kg = last["a"];
            reps = last["b"];
        } else {
            kg = e["kg"] != null ? e["kg"].toFloat() : 0.0;
            reps = e["r"] != null ? e["r"].toNumber() : 8;
        }
        focus = 0;
    }

    function step(dir) {
        if (focus == 0) {
            var st = type().equals("t") ? 5.0 : 1.25;
            kg = kg + dir * st;
            if (kg < 0) {
                kg = 0.0;
            }
        } else {
            reps = reps + dir;
            if (reps < 0) {
                reps = 0;
            }
        }
    }

    // Satz erledigt: true = Pause, false = Training fertig
    function doneSet() {
        res[ei].add({"t" => "n", "a" => kg, "b" => reps});
        if (rec != null) {
            rec.addLap();
        }
        si = si + 1;
        if (si >= setCount()) {
            if (!nextExercise()) {
                return false;
            }
        }
        restEnd = System.getTimer() + restLen * 1000;
        return true;
    }

    function nextExercise() {
        if (ei + 1 >= exCount()) {
            return false;
        }
        ei = ei + 1;
        si = 0;
        loadSet();
        return true;
    }

    function restLeft() {
        var l = (restEnd - System.getTimer()) / 1000;
        return l < 0 ? 0 : l;
    }

    function tick() {
        var hr = heartRate();
        if (hr > 0) {
            hrSum = hrSum + hr;
            hrN = hrN + 1;
        }
        WatchUi.requestUpdate();
    }

    function durationSec() {
        return ((nowMs() - startMs) / 1000l).toNumber();
    }

    function setsDone() {
        var n = 0;
        for (var i = 0; i < res.size(); i++) {
            n = n + res[i].size();
        }
        return n;
    }

    function stop() {
        if (timer != null) {
            timer.stop();
        }
    }

    // Speichern: Garmin-Aktivität + Upload in die App
    function save() {
        stop();
        if (rec != null) {
            rec.stop();
            rec.save();
        }
        var exOut = [];
        for (var i = 0; i < res.size(); i++) {
            if (res[i].size() > 0) {
                var e = r["ex"][i];
                exOut.add({"id" => e["id"], "uni" => e["uni"] == true, "note" => "", "sets" => res[i]});
            }
        }
        var endMs = nowMs();
        var w = {
            "id" => "uhr" + startMs.toString(),
            "name" => r["name"],
            "start" => startMs,
            "end" => endMs,
            "note" => "",
            "rid" => r["id"] != null ? r["id"] : "",
            "src" => "uhr",
            "hr" => hrN > 0 ? hrSum / hrN : 0,
            "ex" => exOut
        };
        if (exOut.size() > 0) {
            queueWorkout(w);
            gNet.upload();
        }
    }

    function discard() {
        stop();
        if (rec != null) {
            rec.stop();
            rec.discard();
        }
    }
}
