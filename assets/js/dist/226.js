var e = require("./es6-promise-alias.js");
var n = require("./simple-peer.js");
var r = n;
var o = require("./55.js");
var a = require("./18.js");
var s = require("./7.js");
var c = require("./crypto-random-id.js");
function u(e, t, i) {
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
function l(e) {
  return function (e) {
    if (Array.isArray(e)) {
      for (var t = 0, i = new Array(e.length); t < e.length; t++) {
        i[t] = e[t];
      }
      return i;
    }
  }(e) || function (e) {
    if (Symbol.iterator in Object(e) || Object.prototype.toString.call(e) === "[object Arguments]") {
      return Array.from(e);
    }
  }(e) || function () {
    throw new TypeError("Invalid attempt to spread non-iterable instance");
  }();
}
function h(e, t) {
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
var f = function () {
  function t(e) {
    (function (e, t) {
      if (!(e instanceof t)) {
        throw new TypeError("Cannot call a class as a function");
      }
    })(this, t);
    this.initializeState(e);
    this.welcomeInfoResolve = null;
    this.peer = null;
  }
  var i;
  var n;
  var f;
  i = t;
  if (n = [{
    key: "initializeState",
    value: function (e) {
      this.state = {
        code: e.code,
        name: e.name,
        connected: false,
        connecting: false,
        gameStarted: false,
        error: "",
        host: null,
        players: [],
        game: e.game,
        changedBlocks: [],
        enqueuedChangedBlocks: [],
        chatLog: []
      };
    }
  }, {
    key: "handleData",
    value: function (e) {
      switch (e.type) {
        case "startGame":
          this.setState({
            gameStarted: true
          });
          break;
        case "players":
          this.handlePlayers(e.players);
          break;
        case "changedBlocks":
          this.handleChangedBlocks(e);
          break;
        case "fireEvent":
          this.state.game.handleFireEvent(e.data);
          break;
        case "chatLog":
          this.handleChatLog(e.chatLog);
          break;
        case "welcomeInfo":
          this.handleWelcomeInfo(e);
          break;
        case "kicked":
          this.handleOnKicked();
          break;
        default:
          throw Error("Unknown input type " + e.type);
      }
    }
  }, {
    key: "handleChangedBlocks",
    value: function (e) {
      if (e.blocks.length || !this.state.game.playerSpawned) {
        if (this.state.game.worldGenerated) {
          if (this.state.enqueuedChangedBlocks.length) {
            this.state.changedBlocks = this.state.enqueuedChangedBlocks.splice(0);
            this.state.game.handleChangedBlocks(this.state.changedBlocks);
            for (var t = 0; t < this.state.changedBlocks.length; t++) {
              s.default.getInstance().addBlockChange(this.state.changedBlocks[t]);
            }
          }
          for (var i = 0; i < e.blocks.length; i++) {
            if (this.state.changedBlocks[e.from + i] === undefined) {
              this.state.changedBlocks[e.from + i] = e.blocks[i];
              s.default.getInstance().addBlockChange(e.blocks[i]);
            }
          }
          this.state.game.handleChangedBlocks(e.blocks);
        } else {
          this.state.enqueuedChangedBlocks = l(this.state.enqueuedChangedBlocks).concat(l(e.blocks));
        }
      }
    }
  }, {
    key: "broadcast",
    value: function (e) {
      if (this.peer.connected) {
        this.peer.send(JSON.stringify(e));
      }
    }
  }, {
    key: "joinGame",
    value: function () {
      var t = this;
      return new e(function (e, i) {
        t.setState({
          error: "",
          connecting: true
        });
        var n = t.state;
        var r = n.code;
        n.database;
        a.a.getGame(r).then(function (i) {
          if (i == null) {
            t.handleNoSuchGame(e, r);
          } else {
            t.handleJoinExistingGame(r, e);
          }
        });
      });
    }
  }, {
    key: "handleJoinExistingGame",
    value: function (e, t) {
      var i = this;
      a.a.getICECandidates(e).then(function (n) {
        var o = c(8);
        a.a.joinSignalingChannel(e, o).then(function () {
          var s = new r({
            initiator: true,
            trickle: false,
            reconnectTimer: 3000,
            config: {
              iceServers: n
            }
          });
          i.peer = s;
          s.on("signal", function (t) {
            a.a.sendSignalingTo(e, "host", o, t).then(function () {});
          });
          a.a.listenForData(e, function (e) {
            if (e.payload.signal !== undefined) {
              s.signal(e.payload.signal);
            }
          });
          s.on("data", function (e) {
            i.handleData(JSON.parse(e));
          });
          i.handleConnectionEstablished(s, t, e);
          i.pollWorldChanges();
          i.handleHostDisconnected(s, e);
          s.on("error", function (e) {
            if (e.code === "ERR_ICE_CONNECTION_FAILURE") {
              console.log("Host disconnected!");
              console.log(e);
              console.log(this);
            }
          });
        });
      });
    }
  }, {
    key: "handleHostDisconnected",
    value: function (e, t) {
      var i = this;
      e.on("close", function () {
        i.setState({
          gameStarted: false,
          connected: false,
          error: "Disconnected from host",
          code: ""
        });
        i.removeOtherPlayers();
      });
    }
  }, {
    key: "handleConnectionEstablished",
    value: function (e, t, i) {
      var n = this;
      e.on("connect", function () {
        setTimeout(function () {
          n.broadcast({
            type: "connected"
          });
          n.setState({
            connected: true,
            connecting: false
          });
        }, 1000);
        t(i);
      });
    }
  }, {
    key: "pollWorldChanges",
    value: function () {
      var e = this;
      setInterval(function () {
        var t = e.state.changedBlocks.length ? e.state.changedBlocks.length : e.state.enqueuedChangedBlocks.length;
        e.broadcast({
          type: "requestChanges",
          from: t
        });
      }, 1000);
    }
  }, {
    key: "handleNoSuchGame",
    value: function (e, t) {
      this.handleWelcomeInfo({
        hostName: "no host",
        gameFull: true,
        playerCount: 0,
        maxPlayers: 0,
        worldSeed: 0,
        noSuchGame: true,
        worldSize: 128,
        numberOfChangedBlocks: 0
      });
      e(t);
    }
  }, {
    key: "getWelcomeInfo",
    value: function () {
      var t = this;
      return new e(function (e, i) {
        t.welcomeInfoResolve = e;
      });
    }
  }, {
    key: "getSpawnedPlayerNames",
    value: function () {
      var e = [this.state.name];
      for (var t in this.state.players) {
        if (this.state.players[t].state.spawned) {
          e.push(this.state.players[t].state.name);
        }
      }
      return e;
    }
  }, {
    key: "setBlockAt",
    value: function (e, t) {
      this.broadcast({
        type: "setBlockTypeAt",
        data: {
          position: e,
          blockTypeId: t
        }
      });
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
    key: "sendJoined",
    value: function (e) {
      var t = {
        message: "",
        timestamp: +new Date(),
        type: "joined",
        from: e
      };
      this.broadcast({
        type: "message",
        message: t
      });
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
      this.broadcast({
        type: "message",
        message: t
      });
    }
  }, {
    key: "setState",
    value: function (e, t) {
      if (e.error == "Disconnected from host" && this.state.game.onHostDisconnect) {
        this.state.game.onHostDisconnect();
      }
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
            u(e, t, i[t]);
          });
        }
        return e;
      }({}, this.state, e);
      if (t && typeof t == "function") {
        t();
      }
    }
  }, {
    key: "removeOtherPlayers",
    value: function () {
      for (var e in this.state.players) {
        if (e !== this.state.name) {
          this.state.players[e].noaPlayer.remove();
          delete this.state.players[e];
        }
      }
    }
  }, {
    key: "handlePlayers",
    value: function (e) {
      if (this.state.game.playerSpawned) {
        var t = [];
        for (var i in e) {
          if (e[i].state.spawned === true) {
            var n = e[i].state.name;
            t.push(n);
            if (n !== this.state.name && this.state.players[n] === undefined) {
              this.state.players[n] = new o.a({
                name: n,
                isClient: true
              });
            }
            if (n !== this.state.name) {
              this.state.players[n].setState(e[i].state);
            }
          }
        }
        for (var r in this.state.players) {
          if (t.indexOf(r) === -1) {
            this.state.players[r].noaPlayer.remove();
            delete this.state.players[r];
          }
        }
      }
    }
  }, {
    key: "kickPlayer",
    value: function (e) {
      return "Command not allowed";
    }
  }, {
    key: "setSpawnToCurrentPosition",
    value: function () {
      return "Command not allowed";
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
    key: "handleChatLog",
    value: function (e) {
      if (this.state.game.playerSpawned) {
        this.state.chatLog = e;
        this.state.game.updateChatLog(this.state.chatLog);
      }
    }
  }, {
    key: "handleOnKicked",
    value: function () {
      if (this.state.game.playerSpawned) {
        this.state.game.onKicked();
      }
    }
  }, {
    key: "handleWelcomeInfo",
    value: function (e) {
      if (this.welcomeInfoResolve != null) {
        this.welcomeInfoResolve(e);
      }
      this.state.game.setHostInfo({
        hostName: e.hostName,
        gameFull: e.gameFull,
        playerCount: e.playerCount,
        maxPlayers: e.maxPlayers,
        worldSeed: e.worldSeed,
        worldSize: e.worldSize,
        spawnPoint: e.spawnPoint,
        noSuchGame: e.noSuchGame !== undefined && e.noSuchGame,
        numberOfChangedBlocks: e.numberOfChangedBlocks
      });
      if (e.gameFull) {
        this.peer.destroy();
      }
    }
  }]) {
    h(i.prototype, n);
  }
  if (f) {
    h(i, f);
  }
  return t;
}();
exports.a = f;