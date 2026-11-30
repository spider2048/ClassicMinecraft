var e = require("./es6-promise-alias.js");
var n = require("./simple-peer.js");
var r = n;
var o = require("./55.js");
var a = require("./18.js");
var s = require("./7.js");
function c(e, t, i) {
  if (t in e) {
    Object.defineProperty(e, t, {
      value: i,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = i;
  }
  return e;
}
function u(e, t) {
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
var l = function () {
  function t(e) {
    var i = this;
    (function (e, t) {
      if (!(e instanceof t)) {
        throw new TypeError("Cannot call a class as a function");
      }
    })(this, t);
    this.maxChangesPerSync = 1000;
    this.initializeState(e);
    this.maxPlayers = 10;
    this.lastUpdate = 0;
    this.changedBlocks = [];
    var n = this;
    this.changedBlockHandler = {
      setBlock: function (e, t) {
        var i = {
          add: false,
          p: e.slice(),
          bt: t
        };
        s.default.getInstance().addBlockChange(i);
        n.changedBlocks.push(i);
      },
      addBlock: function (e, t) {
        var i = {
          add: true,
          p: e.slice(),
          bt: t
        };
        s.default.getInstance().addBlockChange(i);
        n.changedBlocks.push(i);
      }
    };
    setInterval(function () {
      i.update();
    }, 50);
  }
  var i;
  var n;
  var l;
  i = t;
  if (n = [{
    key: "update",
    value: function () {
      new Date();
      this.lastUpdate;
      this.broadcastPlayers();
    }
  }, {
    key: "initializeState",
    value: function (e) {
      var t = {};
      var i = new o.a({
        name: e.name,
        network: this,
        isClient: false,
        peer: {
          send: function () {}
        }
      });
      t[e.name] = i;
      this.state = {
        name: e.name,
        players: t,
        code: null,
        gameStarted: false,
        game: e.game,
        seed: e.seed,
        chatLog: [],
        spawnPoint: null
      };
      this.hostPlayer = i;
    }
  }, {
    key: "setName",
    value: function (e) {
      this.getPlayer().state.name = e;
      this.state.name = e;
    }
  }, {
    key: "getPlayer",
    value: function () {
      return this.hostPlayer;
    }
  }, {
    key: "copyPlayers",
    value: function () {
      return Object.assign({}, this.state.players);
    }
  }, {
    key: "playersToArray",
    value: function () {
      var e = [];
      for (var t in this.state.players) {
        e.push({
          name: t,
          peer: this.state.players[t].peer,
          state: this.state.players[t].state
        });
      }
      return e;
    }
  }, {
    key: "getSpawnedPlayerNames",
    value: function () {
      var e = [];
      for (var t in this.state.players) {
        if (this.state.players[t].state.spawned) {
          e.push(this.state.players[t].state.name);
        }
      }
      return e;
    }
  }, {
    key: "kickPlayer",
    value: function (e) {
      if (this.state.name === e) {
        return "No kicking yourself";
      }
      for (var t in this.state.players) {
        if (this.state.players[t].state.name === e) {
          var i = {
            message: "kicking " + e,
            timestamp: +new Date(),
            type: "message",
            from: this.state.name
          };
          this.handleMessage(i);
          this.broadcastPlayer(t, {
            type: "kicked"
          });
          this.state.players[t].peer.destroy();
          return "Kicking " + e;
        }
      }
      return "No such player";
    }
  }, {
    key: "setSpawnToCurrentPosition",
    value: function () {
      this.state.spawnPoint = this.hostPlayer.state.position;
      return "Spawn point set to " + JSON.stringify(this.hostPlayer.state.position);
    }
  }, {
    key: "getPositionFor",
    value: function (e) {
      for (var t in this.state.players) {
        if (this.state.players[t].state.name === e) {
          return this.state.players[t].state.position;
        }
      }
      return null;
    }
  }, {
    key: "handleData",
    value: function (e, t) {
      switch (t.type) {
        case "connected":
          this.handleConnected(e);
          break;
        case "playerState":
          this.handlePlayerState(e, t.data.state);
          break;
        case "setBlockTypeAt":
          this.state.game.setBlock(t.data.blockTypeId, t.data.position);
          break;
        case "fireEvent":
          this.state.game.handleFireEvent(t.data);
          this.broadcastToOthers(e, {
            type: "fireEvent",
            data: t.data
          });
          break;
        case "message":
          this.handleMessage(t.message);
          break;
        case "requestChanges":
          var i = this.changedBlocks.slice(t.from, t.from + this.maxChangesPerSync);
          if (i.length) {
            this.broadcastPlayer(e, {
              type: "changedBlocks",
              blocks: i,
              from: t.from
            });
          }
          break;
        default:
          throw Error("Unkown data type ", t.type);
      }
    }
  }, {
    key: "broadcastPlayer",
    value: function (e, t) {
      var i = this.state.players[e].peer;
      if (i.connected) {
        i.send(JSON.stringify(t));
      }
    }
  }, {
    key: "broadcast",
    value: function (e) {
      for (var t in this.state.players) {
        this.broadcastPlayer(t, e);
      }
    }
  }, {
    key: "broadcastToOthers",
    value: function (e, t) {
      for (var i in this.state.players) {
        if (e !== i) {
          this.broadcastPlayer(i, t);
        }
      }
    }
  }, {
    key: "broadcastPlayers",
    value: function () {
      this.broadcast({
        type: "players",
        players: this.playersToArray().map(function (e) {
          return {
            name: e.state.name,
            id: e.name,
            state: e.state
          };
        })
      });
    }
  }, {
    key: "handleConnected",
    value: function (e) {
      this.broadcastPlayers();
    }
  }, {
    key: "getOpenGame",
    value: function (t) {
      var i = this;
      return new e(function (e, n) {
        a.a.getGame(t).then(function (t) {
          i.gameCode = t.code;
          console.log("got code " + i.gameCode);
          e(i.gameCode);
        });
      });
    }
  }, {
    key: "initNewGame",
    value: function (t) {
      var i = this;
      return new e(function (e, n) {
        i.getOpenGame(t).then(function (t) {
          i.setState({
            code: t
          });
          e(t);
          a.a.createSignalingChannel(t, "host").then(function () {
            a.a.listenForData(t, function (e) {
              if (e.payload.signal !== undefined) {
                i.handlePlayerSignaling(e, t);
              }
            });
          });
        });
      });
    }
  }, {
    key: "handlePlayerSignaling",
    value: function (e, t) {
      var i = this;
      var n = e.from.split("/")[1];
      if (this.state.players[n] === undefined) {
        var s = new r({
          initiator: false
        });
        s.signal(e.payload.signal);
        s.on("signal", function (e) {
          a.a.sendSignalingTo(t, n, "host", e);
        });
        var c = this.copyPlayers();
        c[n] = new o.a({
          name: n,
          peer: s
        });
        this.setState({
          players: c
        }, function () {
          i.broadcastPlayers();
        });
        s.on("connect", function () {
          var e = i.playersToArray().length;
          var t = e > i.maxPlayers;
          i.sendWelcomeInfo(s, t, e);
          if (t) {
            l(false);
          }
        });
        s.on("data", function (e) {
          i.handleData(n, JSON.parse(e));
        });
        var u = this;
        function l(e) {
          var t = Object.assign({}, u.state.players);
          if (t[n] !== undefined) {
            if (t[n].noaPlayer !== undefined) {
              t[n].noaPlayer.remove();
            }
            if (e && t[n].state.spawned) {
              u.sendLeftMessage(t[n].state.name);
            }
            delete t[n];
            u.setState({
              players: t
            });
            s.destroy();
          }
        }
        s.on("close", function () {
          l(true);
        });
        s.on("error", function (e) {
          e.code;
        });
      }
    }
  }, {
    key: "sendWelcomeInfo",
    value: function (e, t, i) {
      e.send(JSON.stringify({
        type: "welcomeInfo",
        hostName: this.hostPlayer.state.name,
        gameFull: t,
        playerCount: i,
        maxPlayers: this.maxPlayers,
        worldSeed: this.state.seed,
        worldSize: s.default.getInstance().getWorldSize(),
        spawnPoint: this.state.spawnPoint,
        numberOfChangedBlocks: this.changedBlocks.length
      }));
    }
  }, {
    key: "setState",
    value: function (e, t) {
      this.state = function (e) {
        for (var t = 1; t < arguments.length; t++) {
          var i = arguments[t] ?? {};
          var n = Object.keys(i);
          if (typeof Object.getOwnPropertySymbols == "function") {
            n = n.concat(Object.getOwnPropertySymbols(i).filter(function (e) {
              return Object.getOwnPropertyDescriptor(i, e).enumerable;
            }));
          }
          n.forEach(function (t) {
            c(e, t, i[t]);
          });
        }
        return e;
      }({}, this.state, e);
      if (t && typeof t == "function") {
        t();
      }
    }
  }, {
    key: "handlePlayerState",
    value: function (e, t) {
      this.state.players[e].setState(t);
    }
  }, {
    key: "emitFireEvent",
    value: function (e) {
      this.broadcast({
        type: "fireEvent",
        data: e
      });
    }
  }, {
    key: "sendJoinedMessage",
    value: function (e) {
      var t = {
        message: "",
        timestamp: +new Date(),
        type: "joined",
        from: e
      };
      this.handleMessage(t);
    }
  }, {
    key: "sendLeftMessage",
    value: function (e) {
      var t = {
        message: "",
        timestamp: +new Date(),
        type: "left",
        from: e
      };
      this.handleMessage(t);
    }
  }, {
    key: "sendMessage",
    value: function (e) {
      var t = {
        message: e,
        timestamp: +new Date(),
        type: "message",
        from: this.state.name
      };
      this.handleMessage(t);
    }
  }, {
    key: "handleMessage",
    value: function (e) {
      this.state.chatLog.push(e);
      this.state.game.updateChatLog(this.state.chatLog.slice(-20));
      this.broadcastToOthers(this.state.name, {
        type: "chatLog",
        chatLog: this.state.chatLog.slice(-20)
      });
    }
  }, {
    key: "setChangedBlocks",
    value: function (e) {
      this.changedBlocks = e.splice(0);
    }
  }]) {
    u(i.prototype, n);
  }
  if (l) {
    u(i, l);
  }
  return t;
}();
exports.a = l;