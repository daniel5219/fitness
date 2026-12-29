import Toybox.Application;
import Toybox.Lang;
import Toybox.WatchUi;
import Toybox.Communications;

// Verbindung zur Datenbank (Firebase) über das Handy (Garmin Connect App)
class Net {
    var token = null;
    var uid = null;
    var next = null;   // :plan oder :upload
    var busy = false;

    function initialize() {
    }

    function creds() {
        var e = Application.Properties.getValue("email");
        var p = Application.Properties.getValue("password");
        if (e == null || p == null || e.equals("") || p.equals("")) {
            return null;
        }
        return [e, p];
    }

    function syncPlan() {
        login(:plan);
    }

    function upload() {
        login(:upload);
    }

    function login(what) {
        var c = creds();
        if (c == null) {
            if (gPlan == null) {
                gStatus = "In Garmin Connect E-Mail und Passwort eintragen";
            }
            WatchUi.requestUpdate();
            return;
        }
        if (busy) {
            return;
        }
        busy = true;
        next = what;
        Communications.makeWebRequest(
            "https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=" + API_KEY,
            {"email" => c[0], "password" => c[1], "returnSecureToken" => true},
            {
                :method => Communications.HTTP_REQUEST_METHOD_POST,
                :headers => {"Content-Type" => Communications.REQUEST_CONTENT_TYPE_JSON},
                :responseType => Communications.HTTP_RESPONSE_CONTENT_TYPE_JSON
            },
            method(:onLogin)
        );
    }

    function onLogin(code, data) {
        busy = false;
        if (code == 200 && data != null) {
            token = data["idToken"];
            uid = data["localId"];
            if (next == :plan) {
                fetchPlan();
            } else {
                sendQueue();
            }
            return;
        }
        if (gPlan == null) {
            if (code == 400) {
                gStatus = "E-Mail oder Passwort falsch";
            } else if (code == -104 || code == -2) {
                gStatus = "Handy nicht verbunden";
            } else {
                gStatus = "Fehler " + code;
            }
        }
        WatchUi.requestUpdate();
    }

    function authOpts(method) {
        return {
            :method => method,
            :headers => {"Authorization" => "Bearer " + token, "Content-Type" => Communications.REQUEST_CONTENT_TYPE_JSON},
            :responseType => Communications.HTTP_RESPONSE_CONTENT_TYPE_JSON
        };
    }

    function fetchPlan() {
        Communications.makeWebRequest(FS_BASE + uid + "/meta/watch", null, authOpts(Communications.HTTP_REQUEST_METHOD_GET), method(:onPlan));
    }

    function onPlan(code, data) {
        if (code == 200 && data != null && data["fields"] != null && data["fields"]["v"] != null) {
            gPlan = fsVal(data["fields"]["v"]);
            Application.Storage.setValue("plan", gPlan);
            gStatus = "";
        } else if (gPlan == null) {
            gStatus = code == 404 ? "Handy-App einmal öffnen" : "Fehler " + code;
        }
        WatchUi.requestUpdate();
        sendQueue();
    }

    // Fertige Trainings hochladen (bleiben gespeichert, bis es klappt)
    function sendQueue() {
        var q = Application.Storage.getValue("queue");
        if (q == null || q.size() == 0 || token == null) {
            return;
        }
        var w = q[0];
        Communications.makeWebRequest(
            FS_BASE + uid + "/workouts?documentId=" + w["id"],
            {"fields" => toFs(w)["mapValue"]["fields"]},
            authOpts(Communications.HTTP_REQUEST_METHOD_POST),
            method(:onSent)
        );
    }

    function onSent(code, data) {
        var q = Application.Storage.getValue("queue");
        if ((code == 200 || code == 409) && q != null && q.size() > 0) {
            q = q.slice(1, q.size());
            Application.Storage.setValue("queue", q);
            gStatus = "";
            WatchUi.requestUpdate();
            sendQueue();
        }
    }
}

function queueWorkout(w) {
    var q = Application.Storage.getValue("queue");
    if (q == null) {
        q = [];
    }
    q.add(w);
    Application.Storage.setValue("queue", q);
}

// Firestore-Format → normale Werte
function fsVal(v) {
    if (v == null) {
        return null;
    }
    if (v["stringValue"] != null) {
        return v["stringValue"];
    }
    if (v["integerValue"] != null) {
        return v["integerValue"].toString().toLong();
    }
    if (v["doubleValue"] != null) {
        return v["doubleValue"].toFloat();
    }
    if (v["booleanValue"] != null) {
        return v["booleanValue"];
    }
    if (v["arrayValue"] != null) {
        var out = [];
        var vals = v["arrayValue"]["values"];
        if (vals != null) {
            for (var i = 0; i < vals.size(); i++) {
                out.add(fsVal(vals[i]));
            }
        }
        return out;
    }
    if (v["mapValue"] != null) {
        var res = {};
        var f = v["mapValue"]["fields"];
        if (f != null) {
            var keys = f.keys();
            for (var k = 0; k < keys.size(); k++) {
                res[keys[k]] = fsVal(f[keys[k]]);
            }
        }
        return res;
    }
    return null;
}

// Normale Werte → Firestore-Format
function toFs(x) {
    if (x == null) {
        return {"nullValue" => "NULL_VALUE"};
    }
    if (x instanceof Lang.Boolean) {
        return {"booleanValue" => x};
    }
    if (x instanceof Lang.Number || x instanceof Lang.Long) {
        return {"integerValue" => x.toString()};
    }
    if (x instanceof Lang.Float || x instanceof Lang.Double) {
        return {"doubleValue" => x};
    }
    if (x instanceof Lang.String) {
        return {"stringValue" => x};
    }
    if (x instanceof Lang.Array) {
        var vals = [];
        for (var i = 0; i < x.size(); i++) {
            vals.add(toFs(x[i]));
        }
        return {"arrayValue" => {"values" => vals}};
    }
    if (x instanceof Lang.Dictionary) {
        var f = {};
        var keys = x.keys();
        for (var k = 0; k < keys.size(); k++) {
            f[keys[k]] = toFs(x[keys[k]]);
        }
        return {"mapValue" => {"fields" => f}};
    }
    return {"stringValue" => x.toString()};
}
