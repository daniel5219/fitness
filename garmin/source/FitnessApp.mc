import Toybox.Application;
import Toybox.Lang;
import Toybox.WatchUi;
import Toybox.Graphics;
import Toybox.Communications;
import Toybox.Timer;
import Toybox.Attention;
import Toybox.Activity;
import Toybox.System;
import Toybox.Time;

// Firebase-Projekt (gleich wie in der Handy-App)
const API_KEY = "AIzaSyAigEsR9kL6jAXoQCezm5oTh1z6YeR1iBY";
const FS_BASE = "https://firestore.googleapis.com/v1/projects/fitness-4b05d/databases/(default)/documents/users/";

// Farben
const C_ORANGE = 0xFF6A1F;
const C_GRAY = 0x8A8F99;
const C_TRACK = 0x1C1C1F;
const C_WHITE = 0xFFFFFF;

var gPlan = null;      // Plan von der Handy-App
var gStatus = "Lädt …";
var gNet = null;
var gW = null;         // laufendes Training
var gEndReq = false;   // Training beenden angefragt

class FitnessApp extends Application.AppBase {
    function initialize() {
        AppBase.initialize();
    }

    function onStart(state) {
        gNet = new Net();
        var cached = Application.Storage.getValue("plan");
        if (cached != null) {
            gPlan = cached;
            gStatus = "";
        }
        gNet.syncPlan();
    }

    function onStop(state) {
    }

    function getInitialView() {
        return [new StartView(), new StartDelegate()];
    }

    function onSettingsChanged() {
        gNet.syncPlan();
        WatchUi.requestUpdate();
    }
}

function getApp() {
    return Application.getApp();
}

// ---------- Hilfen ----------

function nowMs() {
    return Time.now().value().toLong() * 1000l;
}

function fmtKg(kg) {
    if (kg == null) {
        return "–";
    }
    var s = kg.toFloat().format("%.2f");
    while (s.length() > 0 && s.substring(s.length() - 1, s.length()).equals("0")) {
        s = s.substring(0, s.length() - 1);
    }
    if (s.length() > 0 && s.substring(s.length() - 1, s.length()).equals(".")) {
        s = s.substring(0, s.length() - 1);
    }
    var i = s.find(".");
    if (i != null) {
        s = s.substring(0, i) + "," + s.substring(i + 1, s.length());
    }
    return s;
}

function fmtTime(sec) {
    if (sec < 0) {
        sec = 0;
    }
    var m = sec / 60;
    var s = sec % 60;
    if (m >= 60) {
        return (m / 60).format("%d") + ":" + (m % 60).format("%02d") + ":" + s.format("%02d");
    }
    return m.format("%d") + ":" + s.format("%02d");
}

function clearBlack(dc) {
    dc.setColor(Graphics.COLOR_BLACK, Graphics.COLOR_BLACK);
    dc.clear();
}

// Fortschrittsring am Rand
function drawRing(dc, frac, col) {
    var w = dc.getWidth();
    var h = dc.getHeight();
    var cx = w / 2;
    var cy = h / 2;
    var r = w / 2 - 12;
    dc.setPenWidth(8);
    dc.setColor(C_TRACK, Graphics.COLOR_TRANSPARENT);
    dc.drawCircle(cx, cy, r);
    if (frac > 0) {
        dc.setColor(col, Graphics.COLOR_TRANSPARENT);
        if (frac >= 0.999) {
            dc.drawCircle(cx, cy, r);
        } else {
            var end = 90 - (frac * 360).toNumber();
            dc.drawArc(cx, cy, r, Graphics.ARC_CLOCKWISE, 90, end);
        }
    }
    dc.setPenWidth(1);
}

// Drei Zeilen, alle mittig: Überschrift, großer Wert, untere Zeile
function drawThree(dc, top, big, bottom, bottomCol) {
    var w = dc.getWidth();
    var h = dc.getHeight();
    var cx = w / 2;
    dc.setColor(C_GRAY, Graphics.COLOR_TRANSPARENT);
    dc.drawText(cx, h * 30 / 100, Graphics.FONT_TINY, top, Graphics.TEXT_JUSTIFY_CENTER | Graphics.TEXT_JUSTIFY_VCENTER);
    dc.setColor(C_WHITE, Graphics.COLOR_TRANSPARENT);
    dc.drawText(cx, h / 2, Graphics.FONT_LARGE, big, Graphics.TEXT_JUSTIFY_CENTER | Graphics.TEXT_JUSTIFY_VCENTER);
    dc.setColor(bottomCol, Graphics.COLOR_TRANSPARENT);
    dc.drawText(cx, h * 69 / 100, Graphics.FONT_SMALL, bottom, Graphics.TEXT_JUSTIFY_CENTER | Graphics.TEXT_JUSTIFY_VCENTER);
}

// Großer Wert mit Zahl-Schrift und kleiner Einheit, zusammen mittig
function drawBigNumber(dc, num, unit) {
    var w = dc.getWidth();
    var h = dc.getHeight();
    var fNum = Graphics.FONT_NUMBER_MEDIUM;
    var fUnit = Graphics.FONT_SMALL;
    var wNum = dc.getTextWidthInPixels(num, fNum);
    var wUnit = unit.equals("") ? 0 : dc.getTextWidthInPixels(" " + unit, fUnit);
    var x = (w - wNum - wUnit) / 2;
    dc.setColor(C_WHITE, Graphics.COLOR_TRANSPARENT);
    dc.drawText(x, h / 2, fNum, num, Graphics.TEXT_JUSTIFY_LEFT | Graphics.TEXT_JUSTIFY_VCENTER);
    if (wUnit > 0) {
        dc.setColor(C_GRAY, Graphics.COLOR_TRANSPARENT);
        dc.drawText(x + wNum, h / 2 + 4, fUnit, " " + unit, Graphics.TEXT_JUSTIFY_LEFT | Graphics.TEXT_JUSTIFY_VCENTER);
    }
}

function heartRate() {
    var info = Activity.getActivityInfo();
    if (info != null && info.currentHeartRate != null) {
        return info.currentHeartRate;
    }
    return 0;
}

function beepAndVibrate() {
    if (Attention has :vibrate) {
        Attention.vibrate([new Attention.VibeProfile(100, 700), new Attention.VibeProfile(0, 200), new Attention.VibeProfile(100, 700)]);
    }
    if (Attention has :playTone) {
        Attention.playTone(Attention.TONE_ALARM);
    }
}
