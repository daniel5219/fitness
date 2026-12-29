import Toybox.Lang;
import Toybox.WatchUi;
import Toybox.Graphics;
import Toybox.System;

// ---------- Start ----------
var gSel = -1;

function routines() {
    if (gPlan == null || gPlan["r"] == null) {
        return [];
    }
    return gPlan["r"];
}

function selIndex() {
    var L = routines();
    if (L.size() == 0) {
        return -1;
    }
    if (gSel < 0 || gSel >= L.size()) {
        var nx = gPlan["nx"];
        gSel = nx != null && nx >= 0 && nx < L.size() ? nx.toNumber() : 0;
    }
    return gSel;
}

class StartView extends WatchUi.View {
    function initialize() {
        View.initialize();
    }

    function onUpdate(dc) {
        clearBlack(dc);
        var i = selIndex();
        if (i < 0) {
            dc.setColor(C_GRAY, Graphics.COLOR_TRANSPARENT);
            dc.drawText(dc.getWidth() / 2, dc.getHeight() / 2, Graphics.FONT_SMALL, gStatus.equals("") ? "Kein Plan" : gStatus, Graphics.TEXT_JUSTIFY_CENTER | Graphics.TEXT_JUSTIFY_VCENTER);
            return;
        }
        var goal = gPlan["goal"] != null && gPlan["goal"] > 0 ? gPlan["goal"].toFloat() : 3.0;
        var done = gPlan["done"] != null ? gPlan["done"].toFloat() : 0.0;
        drawRing(dc, done / goal, C_ORANGE);
        var nx = gPlan["nx"];
        var top = (nx != null && i == nx) ? "Heute" : (i + 1).format("%d") + " / " + routines().size().format("%d");
        drawThree(dc, top, routines()[i]["name"], "Start", C_ORANGE);
    }
}

class StartDelegate extends WatchUi.BehaviorDelegate {
    function initialize() {
        BehaviorDelegate.initialize();
    }

    function start() {
        var i = selIndex();
        if (i < 0) {
            gNet.syncPlan();
            return true;
        }
        var r = routines()[i];
        if (r["ex"] == null || r["ex"].size() == 0) {
            return true;
        }
        gEndReq = false;
        gW = new Workout(r, gPlan["rest"]);
        WatchUi.switchToView(new SetView(), new SetDelegate(), WatchUi.SLIDE_LEFT);
        return true;
    }

    function onSelect() {
        return start();
    }

    function onTap(evt) {
        return start();
    }

    function onNextPage() {
        var L = routines();
        if (L.size() > 0) {
            gSel = (selIndex() + 1) % L.size();
            WatchUi.requestUpdate();
        }
        return true;
    }

    function onPreviousPage() {
        var L = routines();
        if (L.size() > 0) {
            gSel = (selIndex() - 1 + L.size()) % L.size();
            WatchUi.requestUpdate();
        }
        return true;
    }
}

// ---------- Satz ----------
class SetView extends WatchUi.View {
    function initialize() {
        View.initialize();
    }

    function onShow() {
        if (gEndReq) {
            gEndReq = false;
            WatchUi.switchToView(new DoneView(), new DoneDelegate(), WatchUi.SLIDE_LEFT);
        }
    }

    function onUpdate(dc) {
        clearBlack(dc);
        var w = gW;
        drawRing(dc, w.si.toFloat() / w.setCount(), C_ORANGE);
        var h = dc.getHeight();
        var cx = dc.getWidth() / 2;
        dc.setColor(C_GRAY, Graphics.COLOR_TRANSPARENT);
        dc.drawText(cx, h * 30 / 100, Graphics.FONT_TINY, w.ex()["n"], Graphics.TEXT_JUSTIFY_CENTER | Graphics.TEXT_JUSTIFY_VCENTER);
        var t = w.type();
        if (t.equals("t")) {
            drawBigNumber(dc, fmtKg(w.kg), "s");
        } else if (t.equals("b") && w.kg == 0) {
            drawBigNumber(dc, w.reps.format("%d"), "Wdh");
        } else {
            drawBigNumber(dc, fmtKg(w.kg), "kg");
        }
        if (!t.equals("t") && !(t.equals("b") && w.kg == 0)) {
            dc.setColor(w.focus == 1 ? C_WHITE : C_GRAY, Graphics.COLOR_TRANSPARENT);
            dc.drawText(cx, h * 69 / 100, Graphics.FONT_SMALL, "× " + w.reps.format("%d"), Graphics.TEXT_JUSTIFY_CENTER | Graphics.TEXT_JUSTIFY_VCENTER);
        }
    }
}

class SetDelegate extends WatchUi.BehaviorDelegate {
    function initialize() {
        BehaviorDelegate.initialize();
    }

    // START: Satz erledigt
    function onSelect() {
        if (gW.doneSet()) {
            WatchUi.switchToView(new RestView(), new RestDelegate(), WatchUi.SLIDE_LEFT);
        } else {
            WatchUi.switchToView(new DoneView(), new DoneDelegate(), WatchUi.SLIDE_LEFT);
        }
        return true;
    }

    // Antippen: zwischen Gewicht und Wiederholungen wechseln
    function onTap(evt) {
        var t = gW.type();
        if (!t.equals("t")) {
            gW.focus = gW.focus == 0 ? 1 : 0;
            if (t.equals("b") && gW.kg == 0) {
                gW.focus = 1;
            }
            WatchUi.requestUpdate();
        }
        return true;
    }

    function onPreviousPage() {
        gW.step(1);
        WatchUi.requestUpdate();
        return true;
    }

    function onNextPage() {
        gW.step(-1);
        WatchUi.requestUpdate();
        return true;
    }

    // Lange UP drücken: Übung überspringen
    function onMenu() {
        if (gW.nextExercise()) {
            WatchUi.requestUpdate();
        } else {
            WatchUi.switchToView(new DoneView(), new DoneDelegate(), WatchUi.SLIDE_LEFT);
        }
        return true;
    }

    function onBack() {
        WatchUi.pushView(new WatchUi.Confirmation("Training beenden?"), new EndConfirm(), WatchUi.SLIDE_IMMEDIATE);
        return true;
    }
}

class EndConfirm extends WatchUi.ConfirmationDelegate {
    function initialize() {
        ConfirmationDelegate.initialize();
    }

    function onResponse(response) {
        if (response == WatchUi.CONFIRM_YES) {
            gEndReq = true;
        }
        return true;
    }
}

// ---------- Pause ----------
class RestView extends WatchUi.View {
    var beeped = false;

    function initialize() {
        View.initialize();
    }

    function onUpdate(dc) {
        clearBlack(dc);
        var left = gW.restLeft();
        if (left <= 0 && !beeped) {
            beeped = true;
            beepAndVibrate();
            WatchUi.switchToView(new SetView(), new SetDelegate(), WatchUi.SLIDE_LEFT);
            return;
        }
        drawRing(dc, left.toFloat() / gW.restLen, C_WHITE);
        var hr = heartRate();
        drawThree(dc, "Pause", fmtTime(left), hr > 0 ? hr.format("%d") + " bpm" : "", C_GRAY);
    }
}

class RestDelegate extends WatchUi.BehaviorDelegate {
    function initialize() {
        BehaviorDelegate.initialize();
    }

    // START: Pause überspringen
    function onSelect() {
        gW.restEnd = 0;
        WatchUi.switchToView(new SetView(), new SetDelegate(), WatchUi.SLIDE_LEFT);
        return true;
    }

    function onTap(evt) {
        return onSelect();
    }

    // UP / DOWN: Pause +15 / −15 Sekunden
    function onPreviousPage() {
        gW.restEnd = gW.restEnd + 15000;
        WatchUi.requestUpdate();
        return true;
    }

    function onNextPage() {
        gW.restEnd = gW.restEnd - 15000;
        WatchUi.requestUpdate();
        return true;
    }

    function onBack() {
        WatchUi.pushView(new WatchUi.Confirmation("Training beenden?"), new EndConfirm(), WatchUi.SLIDE_IMMEDIATE);
        return true;
    }
}

// ---------- Fertig ----------
class DoneView extends WatchUi.View {
    var saved = false;

    function initialize() {
        View.initialize();
    }

    function onUpdate(dc) {
        clearBlack(dc);
        drawRing(dc, 1.0, C_ORANGE);
        if (saved) {
            drawThree(dc, "Gespeichert", gW.setsDone().format("%d") + " Sätze", "Zurück zum Beenden", C_GRAY);
            return;
        }
        drawThree(dc, "Fertig", fmtTime(gW.durationSec()), "Speichern", C_ORANGE);
    }
}

class DoneDelegate extends WatchUi.BehaviorDelegate {
    function initialize() {
        BehaviorDelegate.initialize();
    }

    function onSelect() {
        var v = WatchUi.getCurrentView()[0];
        if (v instanceof DoneView && !v.saved) {
            gW.save();
            v.saved = true;
            WatchUi.requestUpdate();
        } else {
            System.exit();
        }
        return true;
    }

    function onTap(evt) {
        return onSelect();
    }

    function onBack() {
        var v = WatchUi.getCurrentView()[0];
        if (v instanceof DoneView && v.saved) {
            System.exit();
        }
        WatchUi.pushView(new WatchUi.Confirmation("Verwerfen?"), new DiscardConfirm(), WatchUi.SLIDE_IMMEDIATE);
        return true;
    }
}

class DiscardConfirm extends WatchUi.ConfirmationDelegate {
    function initialize() {
        ConfirmationDelegate.initialize();
    }

    function onResponse(response) {
        if (response == WatchUi.CONFIRM_YES) {
            gW.discard();
            System.exit();
        }
        return true;
    }
}
