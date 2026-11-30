require("./babel-polyfill.js");
require("./396.js");
import * as n from "./18.js";
import * as r from "./137.js";
import * as o from "./226.js";
import * as a from "./94.js";
import * as s from "./55.js";
import * as c from "./136.js";
import * as u from "./7.js";
function l(e, t) {
  for (var i = 0; i < t.length; i++) {
    var n = t[i];
    n.enumerable = n.enumerable || false;
    n.configurable = true;
    if ("value" in n) {
      n.writable = true;
    }
    Object.defineProperty(e, n.key, n);
  }
}
new (function () {
  function e() {
    var t = this;
    (function (e, t) {
      if (!(e instanceof t)) {
        throw new TypeError("Cannot call a class as a function");
      }
    })(this, e);
    n.a.init();
    n.a.executeXhr("/game/multiplayer-enabled", "get").then(function (e) {
      var i = new a.a();
      var n = Math.floor(Math.random() * 99999999999999);
      var r = new URL(document.location).searchParams;
      if (u.default.getInstance().gameSaved()) {
        n = u.default.getInstance().getWorldSeed();
      }
      i.noWebrtcJoin = false;
      var o = new c.default();
      if (o.isMobile) {
        document.getElementById("mobile").style.display = "block";
      } else if (o.isWebGLSupported) {
        var s = JSON.parse(e).multiplayerEnabled;
        if (o.isSinglePlayer || s !== "true") {
          t.setupAsSinglePlayer(n, i);
        } else if (r.get("join") === null) {
          t.setupAsHost(r, n, i);
        } else if (o.isWebRTCSupported) {
          t.setupAsClient(r, i);
        } else {
          t.setupAsHost(r, n, i);
          i.noWebrtcJoin = true;
        }
      } else {
        document.getElementById("webgl_webrtc").style.display = "block";
      }
    });
  }
  var t;
  var i;
  var h;
  t = e;
  if (i = [{
    key: "setupAsClient",
    value: function (e, t) {
      var i = e.get("join");
      var n = new o.a({
        code: i,
        game: t
      });
      var r = null;
      t.setName = function (e) {
        if (r === null) {
          r = new s.a({
            name: e,
            network: n,
            isSelf: true,
            isClient: true
          }, function (e) {
            n.broadcast({
              type: "playerState",
              data: {
                state: e
              }
            });
          });
          n.setState({
            name: e
          });
          t.setPlayer(r);
        }
      };
      n.joinGame().then(function (e) {
        u.default.getInstance().clearData();
      });
      n.getWelcomeInfo().then(function (e) {
        u.default.getInstance().setWorldSeed(e.worldSeed);
        u.default.getInstance().setWorldSize(e.worldSize);
        t.initialize({
          seed: e.worldSeed,
          network: n
        });
        t.client = n;
      });
    }
  }, {
    key: "setupAsSinglePlayer",
    value: function (e, t) {
      var i = new r.a({
        name: "temp",
        seed: e,
        game: t
      });
      u.default.getInstance().setWorldSeed(e);
      if (u.default.getInstance().gameSaved()) {
        var n = u.default.getInstance().getChangedBlocks();
        i.setChangedBlocks(n);
      }
      t.initialize({
        seed: e,
        player: i.getPlayer(),
        network: i,
        singlePlayer: true
      });
      t.setChangedBlockHandler(i.changedBlockHandler);
      t.setName = function (e) {
        i.setName(e);
      };
    }
  }, {
    key: "setupAsHost",
    value: function (e, t, i) {
      var n = this;
      var o = e.get("host") !== null ? e.get("host") : null;
      var a = new r.a({
        name: "temp",
        seed: t,
        game: i
      });
      u.default.getInstance().setWorldSeed(t);
      if (u.default.getInstance().gameSaved()) {
        var s = u.default.getInstance().getChangedBlocks();
        a.setChangedBlocks(s);
      }
      a.initNewGame(o).then(function (r) {
        n.setHostUrl(e, r);
        i.initialize({
          seed: t,
          player: a.getPlayer(),
          network: a
        });
        i.setChangedBlockHandler(a.changedBlockHandler);
      });
      i.setName = function (e) {
        a.setName(e);
      };
    }
  }, {
    key: "setHostUrl",
    value: function (e, t) {
      if ("URLSearchParams" in window) {
        var i = new URLSearchParams(window.location.search);
        i.set("host", t);
        history.pushState({}, t, "?" + i.toString());
      }
    }
  }]) {
    l(t.prototype, i);
  }
  if (h) {
    l(t, h);
  }
  return e;
}())();