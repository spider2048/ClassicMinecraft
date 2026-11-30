function n(e, t) {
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
var r = function () {
  function e() {
    (function (e, t) {
      if (!(e instanceof t)) {
        throw new TypeError("Cannot call a class as a function");
      }
    })(this, e);
    e.instance ||= this;
    this.changedBlocks = {};
    this.worldSeed = null;
    this.worldSize = 128;
    this.timeout = null;
    this.version = 0;
    this.loadDataIfExists();
    return e.instance;
  }
  var t;
  var i;
  var r;
  t = e;
  r = [{
    key: "getInstance",
    value: function () {
      if (e.instance === undefined) {
        e.instance = new e();
      }
      return e.instance;
    }
  }];
  if (i = [{
    key: "loadDataIfExists",
    value: function () {
      var e = localStorage.getItem("savedGame");
      if (e) {
        var t = JSON.parse(e);
        this.worldSeed = t.worldSeed;
        this.changedBlocks = t.changedBlocks;
        this.worldSize = t.worldSize;
        this.version = t.version !== undefined ? t.version : 0;
      }
      if (this.version === 0) {
        this.clearData();
      }
    }
  }, {
    key: "gameSaved",
    value: function () {
      return !!this.worldSeed;
    }
  }, {
    key: "updateData",
    value: function () {
      var e = JSON.stringify({
        worldSeed: this.worldSeed,
        changedBlocks: this.changedBlocks,
        worldSize: this.worldSize,
        version: 1
      });
      localStorage.setItem("savedGame", e);
    }
  }, {
    key: "clearData",
    value: function () {
      this.worldSeed = null;
      this.changedBlocks = {};
      this.updateData();
    }
  }, {
    key: "setWorldSeed",
    value: function (e) {
      this.worldSeed = e;
      this.updateData();
    }
  }, {
    key: "getWorldSeed",
    value: function () {
      return this.worldSeed;
    }
  }, {
    key: "setWorldSize",
    value: function (e) {
      this.worldSize = e;
      this.updateData();
    }
  }, {
    key: "getWorldSize",
    value: function () {
      return this.worldSize;
    }
  }, {
    key: "addBlockChange",
    value: function (e) {
      var t = this;
      this.changedBlocks["p" + e.p[0] + "_" + e.p[1] + "_" + e.p[2]] = {
        a: e.add ? 1 : 0,
        bt: e.bt
      };
      if (this.timeout === null) {
        this.timeout = setTimeout(function () {
          Date.now();
          t.updateData();
          t.timeout = null;
        }, 3000);
      }
    }
  }, {
    key: "getChangedBlocks",
    value: function () {
      var e = [];
      for (var t in this.changedBlocks) {
        var i = t.substr(1).split("_").map(function (e) {
          return parseInt(e);
        });
        e.push({
          p: i,
          add: !!this.changedBlocks[t].a,
          bt: this.changedBlocks[t].bt
        });
      }
      return e;
    }
  }]) {
    n(t.prototype, i);
  }
  if (r) {
    n(t, r);
  }
  return e;
}();
exports.default = r;