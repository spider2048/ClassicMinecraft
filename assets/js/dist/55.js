var n = require("./94.js");
function r(e, t) {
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
var o = function () {
  function e(t, i) {
    (function (e, t) {
      if (!(e instanceof t)) {
        throw new TypeError("Cannot call a class as a function");
      }
    })(this, e);
    if (e.id === undefined) {
      e.id = 10000;
    }
    this.isClient = t.isClient;
    this.isSelf = t.isSelf !== undefined && t.isSelf;
    this.network = t.network !== undefined ? t.network : null;
    this.initializeState(t);
    this.positionCallback = typeof i == "function" ? i : null;
    this.id = e.id += 1;
    if (this.isClient === true) {
      this.sendJoined();
    }
  }
  var t;
  var i;
  var o;
  t = e;
  if (i = [{
    key: "initializeState",
    value: function (e) {
      this.state = {
        name: e.name,
        position: {
          x: 0,
          y: 0,
          z: 0
        },
        rotation: {
          x: 0,
          y: 0,
          z: 0
        },
        walking: false,
        spawned: false
      };
      this.peer = e.peer;
    }
  }, {
    key: "setPosition",
    value: function (e, t, i) {
      this.state.walking = e.x !== this.state.position.x || e.z !== this.state.position.z;
      this.state.position = e;
      this.state.rotation = t;
      this.state.spawned = i;
      if (this.positionCallback) {
        this.positionCallback(this.state);
      }
    }
  }, {
    key: "setState",
    value: function (e) {
      var t = this.state.name !== e.name;
      this.state.position = e.position;
      this.state.rotation = e.rotation;
      this.state.walking = e.walking;
      this.state.spawned = e.spawned;
      this.state.name = e.name;
      if ((this.noaPlayer === undefined || t) && this.state.spawned) {
        if (this.noaPlayer !== undefined) {
          this.noaPlayer.remove();
        }
        this.noaPlayer = n.a.getInstance().addPlayer(0, 0, 0, this.state.name, this.id);
      }
      if (this.noaPlayer !== undefined) {
        this.noaPlayer.setPosition(e.position.x, e.position.y, e.position.z);
        this.noaPlayer.setRotation(0, e.rotation.y, 0);
        this.noaPlayer.walking = e.walking;
      }
    }
  }, {
    key: "sendJoined",
    value: function () {
      if (this.network != null) {
        this.network.sendJoined(this.state.name);
      }
    }
  }, {
    key: "sendMessage",
    value: function (e) {
      if (this.network != null) {
        this.network.sendMessage(e);
      }
    }
  }, {
    key: "emitFireEvent",
    value: function (e) {
      if (this.network != null) {
        this.network.emitFireEvent(e);
      }
    }
  }]) {
    r(t.prototype, i);
  }
  if (o) {
    r(t, o);
  }
  return e;
}();
exports.a = o;