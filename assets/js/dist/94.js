var n = require("./7.js");
function r(e) {
  var t = 2;
  var i = 256;
  var n = 10;
  var r = document.createElement("canvas");
  r.width = window.innerWidth - 16;
  r.height = i * t;
  var o = r.getContext("2d");
  o.imageSmoothingEnabled = false;
  var a = document.getElementById("chat");
  a.appendChild(r);
  a.style.width = r.width + "px";
  a.style.height = i * t + "px";
  var s = "";
  var c = 0;
  var l = [];
  var h = 0;
  var f = {
    player: null,
    isOpen: false,
    open: function () {
      n = 20;
      c = performance.now();
      f.isOpen = true;
      i = 512;
      f.resize();
      document.addEventListener("keypress", f.keypress, false);
      document.addEventListener("keydown", f.keydown, false);
      document.exitPointerLock();
      e.inputs.state.active = false;
    },
    close: function () {
      document.removeEventListener("keypress", f.keypress);
      document.removeEventListener("keydown", f.keydown);
      var t = document.getElementById("noa-container");
      setTimeout(function () {
        if (t != null) {
          t.requestPointerLock();
        }
      }, 200);
      n = 10;
      f.isOpen = false;
      i = 256;
      f.resize();
      e.inputs.state.active = true;
    },
    sendMessage: function (e) {
      if (e.indexOf("/") == 0) {
        var t = "Unknown command. Type \"/help\" for help.";
        if (e.indexOf("/ban") == 0) {
          t = "Command disabled.";
        }
        if (e.indexOf("/banip") == 0) {
          t = "Command disabled.";
        }
        if (e.indexOf("/say") == 0) {
          t = "Command disabled.";
        }
        if (e.indexOf("/deop") == 0) {
          t = "Command disabled.";
        }
        if (e.indexOf("/kick") == 0) {
          var i = e.substr(e.indexOf("kick") + 5).trim();
          t = u.getInstance().kickPlayer(i);
        }
        if (e.indexOf("/op") == 0) {
          t = "Command disabled.";
        }
        if (e.indexOf("/tp") == 0) {
          var n = e.substr(e.indexOf("tp") + 3).trim();
          t = u.getInstance().teleportToPlayer(n);
        }
        if (e.indexOf("/unban") == 0) {
          t = "Command disabled.";
        }
        if (e.indexOf("/setspawn") == 0) {
          t = u.getInstance().setSpawn();
        }
        if (e.indexOf("/solid") == 0) {
          t = "Command disabled.";
        }
        if (e.indexOf("/list") == 0) {
          t = JSON.stringify(u.getInstance().getPlayerNames()).slice(1, -1);
        }
        if (e.indexOf("/help") == 0) {
          t = "Available Commands: /list /kick /tp /setspawn /help";
        }
        l.push({
          type: "local",
          message: t,
          from: "",
          timestamp: new Date().getTime()
        });
        if (l.length > 20) {
          l.shift();
        }
        return;
      }
      if (f.player != null) {
        f.player.sendMessage(e);
      }
    },
    keydown: function (e) {
      if (e.shiftKey && e.keyCode == 55) {
        e.preventDefault();
        f.keypress(e);
      }
      if (e.keyCode == 13) {
        var t = s.trim();
        if (t.length > 0) {
          f.sendMessage(t);
        }
        s = "";
        f.redraw();
        return;
      }
      if (e.keyCode == 8 && s.length > 0) {
        s = s.substring(0, s.length - 1);
      }
      f.redraw();
    },
    keypress: function (e) {
      if (!(performance.now() < c + 100)) {
        var t = e.key;
        var i = 10;
        if (f.player != null) {
          i = f.player.state.name.length;
        }
        if ("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ,.:-_'*!\\\"#%/()=+?[]{}<>@|$;".indexOf(t) >= 0 && s.length < 64 - (i + 2)) {
          s += t;
        }
        f.redraw();
      }
    },
    update: function (e) {
      for (l = function (e) {
        for (var t = e.concat(), i = 0; i < t.length; ++i) {
          for (var n = i + 1; n < t.length; ++n) {
            if (JSON.stringify(t[i]) === JSON.stringify(t[n])) {
              t.splice(n--, 1);
            }
          }
        }
        return t;
      }(l.concat(e)); l.length > 20;) {
        l.shift();
      }
      f.redraw();
    },
    tick: function () {
      var e = new Date().getTime();
      if (!(e < h + 1000)) {
        var t = false;
        for (var i = 0; i < l.length; i++) {
          if (l[i].timestamp + 10000 < e) {
            l[i].isOld = true;
            t = true;
          }
        }
        if (t) {
          f.redraw();
        }
        h = e;
      }
    },
    redraw: function () {
      o.clearRect(0, 0, r.width, i * t);
      o.font = t * 14 + "px Minecraft, sans-serif";
      o.textBaseline = "alphabetic";
      o.textAlign = "left";
      var e = t * 4;
      var a = t * 2;
      if (f.isOpen) {
        o.fillStyle = "rgba(0,0,0,0.6)";
        o.fillRect(0, i * t - t * 25, r.width, i * t);
        var c = i * t - t * 7;
        o.fillStyle = "rgb(63,63,63)";
        o.fillText("> " + s, e + a, c + a);
        o.fillStyle = "rgb(255,255,255)";
        o.fillText("> " + s, e, c);
      }
      e = 0;
      var u = 1;
      for (var h = l.length - 1; h >= 0; h--) {
        if (!l[h].isOld || f.isOpen) {
          if (u > n) {
            break;
          }
          var d = "";
          var p = "rgb(255,255,255)";
          switch (l[h].type) {
            case "message":
              d = l[h].from + ": " + l[h].message;
              break;
            case "left":
              d = l[h].from + " left the game";
              p = "rgb(255,255,64)";
              break;
            case "joined":
              d = l[h].from + " joined the game";
              p = "rgb(255,255,64)";
              break;
            case "local":
              d = l[h].message;
              p = "rgb(255,255,64)";
          }
          var m = i * t - t * 25 - u++ * 15 * t;
          o.fillStyle = "rgb(63,63,63)";
          o.fillText(d, e + a, m + a);
          o.fillStyle = p;
          o.fillText(d, e, m);
        }
      }
    },
    resize: function () {
      t = 2;
      if (window.innerHeight < 600) {
        t = 1;
      }
      r.width = window.innerWidth - 16;
      r.height = i * t;
      a.style.width = r.width + "px";
      a.style.height = i * t + "px";
      o.imageSmoothingEnabled = false;
      f.redraw();
    }
  };
  f.resize();
  return f;
}
function o(e) {
  return r(e);
}
function a(e) {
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
function s(e, t) {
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
window.BABYLON = require("./babylon-4.0.3.js");
var c = function () {
  function e() {
    (function (e, t) {
      if (!(e instanceof t)) {
        throw new TypeError("Cannot call a class as a function");
      }
    })(this, e);
    e.instance ||= this;
    return e.instance;
  }
  var t;
  var r;
  var c;
  t = e;
  c = [{
    key: "getInstance",
    value: function () {
      if (e.instance === undefined) {
        e.instance = new e();
      }
      return e.instance;
    }
  }];
  if (r = [{
    key: "initialize",
    value: function (e) {
      var t = this;
      this.playerSpawned = false;
      this.worldGenerated = false;
      this.worldInitialized = false;
      this.client = null;
      this.network = e.network;
      var r = require("./noa-engine-0.20.x.js");
      var s = require("./495.js");
      this.soundPlayer = require("./497.js")();
      var c;
      var u = require("./499.js");
      var l = require("./500.js");
      var h = require("./501.js");
      var f = require("./502.js");
      var d = require("./503.js");
      var p = require("./194.js");
      var m = u();
      var g = 32;
      var _ = 128;
      var v = 30;
      var y = null;
      var b = false;
      var E = false;
      var T = this;
      if (Math.round(e.seed) == e.seed) {
        this.player = e.player !== undefined ? e.player : null;
        var A = new URLSearchParams(window.location.search);
        var x = A.get("size");
        if (x == "small") {
          _ = 128;
        }
        if (x == "normal") {
          _ = 256;
        }
        if (x == "huge") {
          _ = 512;
        }
        if (n.default.getInstance().gameSaved()) {
          _ = n.default.getInstance().getWorldSize();
        } else {
          n.default.getInstance().setWorldSize(_);
        }
        if (typeof Worker != "undefined") {
          if (S === undefined) {
            var S = new Worker("assets/js/RandomLevelWorker.js");
            S.postMessage({
              worldSize: _,
              seed: e.seed
            });
            m.show();
          }
          S.onmessage = function (e) {
            var t = e.data;
            m.task = t.string;
            m.percent = t.percent;
            m.tick();
            if (t.tiles != null) {
              y = t.tiles;
              T.worldGenerated = true;
              if (T.client == null) {
                if (n.default.getInstance().gameSaved()) {
                  T.syncSavedWorld();
                  Ee();
                } else {
                  Ee();
                }
              } else if (T.client) {
                if (T.hostInfo) {
                  if (T.hostInfo.numberOfChangedBlocks <= 0) {
                    Ee();
                  } else {
                    T.client.broadcast({
                      type: "requestChanges",
                      from: T.client.state.changedBlocks.length
                    });
                  }
                } else {
                  Ee();
                }
              }
            }
          };
        } else {
          console.log("No worker support.");
        }
        var C = _ * 0.5;
        var P = 8000;
        var R = 24000;
        var M = 8000;
        var O = 24000;
        var w = 3000;
        var I = 12000;
        var D = {
          chunkSize: g,
          chunkAddDistance: 7,
          chunkRemoveDistance: 8,
          blockTestDistance: 6,
          playerStart: [C + 0.5, 48, C + 0.5],
          playerHeight: 1.8,
          texturePath: "assets/textures/",
          useAO: false,
          stickyPointerLock: true
        };
        this.lightDepths = new Array(_);
        for (var L = 0; L < _; L++) {
          this.lightDepths[L] = new Array(_);
        }
        var F = {
          music: false,
          sound: true,
          invert: false,
          fps: false,
          drawDistance: 0,
          forward: "W",
          left: "A",
          backward: "S",
          right: "D",
          jump: "<space>",
          build: "B",
          chat: "T",
          fog: "F",
          saveLoc: "<enter>",
          loadLoc: "R",
          username: ""
        };
        var B = JSON.parse(localStorage.getItem("settings"));
        if (B != null && !B.back) {
          F = B;
        }
        var N = {
          forward: F.forward,
          left: F.left,
          backward: F.backward,
          right: F.right,
          fire: "<mouse 1>",
          "mid-fire": "<mouse 2>",
          "alt-fire": "<mouse 3>",
          jump: F.jump,
          build: F.build,
          chat: F.chat,
          fog: F.fog,
          saveLoc: F.saveLoc,
          loadLoc: F.loadLoc,
          spawnSteve: "G"
        };
        D.bindings = N;
        D.settings = F;
        this.soundPlayer.musicOn = F.music;
        this.soundPlayer.soundOn = F.sound;
        var k = r(D);
        k.setPaused(true);
        k.worldSize = _;
        k.worldHeight = 64;
        k.waterLevel = v;
        k.time = 0;
        k.rendering._camera.minZ = 0.1;
        k.rendering._camera.fov = Math.PI * 70 / 180;
        k.rendering._scene.fogColor = new BABYLON.Color3(0.9, 0.95, 1);
        k.rendering._scene.fogMode = BABYLON.Scene.FOGMODE_EXP2;
        k.rendering._scene.fogDensity = 0.002;
        k.rendering._scene.clearColor = k.rendering._scene.fogColor;
        if (this.hostInfo) {
          k.hostInfo = this.hostInfo;
        } else {
          k.hostInfo = {
            maxPlayers: this.player.network.maxPlayers
          };
        }
        var U = l(k);
        var V = h(U);
        var G = f(k, e.singlePlayer);
        var z = p(k);
        this.addParticles = s(k);
        var j = U.currentId - 1;
        k.on("tick", function (e) {
          k.time += e;
          if (T.player != null && c.player == null) {
            c.player = T.player;
          }
          if (c) {
            c.tick();
          }
          if (z && z.isOpen) {
            z.tick();
          }
          if (W) {
            W.material.diffuseTexture.uOffset = k.time * 2e-7;
          }
          if (T.steveArray) {
            for (var t = 0; t < T.steveArray.length; t++) {
              var i = T.steveArray[t];
              i.tick(e);
              if (i.state.shouldRemove) {
                i.remove();
                T.steveArray.splice(t, 1)[0] = null;
              }
            }
          }
          (function () {
            if (k.time > he + le) {
              var e = fe.slice();
              fe.length = 0;
              for (var t = 0; t < e.length; t++) {
                var i;
                var n = e[t];
                (i = n).func.apply(i, a(n.args));
              }
              he = k.time;
            }
            if (k.time > me + pe) {
              var e = ge.slice();
              ge.length = 0;
              for (var t = 0; t < e.length; t++) {
                var r;
                var n = e[t];
                (r = n).func.apply(r, a(n.args));
              }
              me = k.time;
            }
          })();
        });
        this.getBrightness = function (e, t, i) {
          if (e < 0 || t < 0 || i < 0 || e >= _ - 1 || i >= _ - 1) {
            if (t >= v) {
              return 1;
            } else {
              return 0.6;
            }
          } else if (t >= T.lightDepths[e][i] + 1) {
            return 1;
          } else {
            return 0.6;
          }
        };
        k.getBrightness = this.getBrightness;
        this.addBlockCheckLit = function (e, t, i) {
          var n = this.lightDepths[e][i];
          if (t >= n) {
            if (Math.floor(t / g) != Math.floor(n / g)) {
              var r = k.world.getBlockID(e, n, i);
              k.world.setBlockID(0, e, n, i);
              k.world.setBlockID(r, e, n, i);
            }
            this.lightDepths[e][i] = t;
          }
        };
        this.removeBlockCheckLit = function (e, t, i) {
          var n = this.lightDepths[e][i];
          if (t >= n) {
            for (var r = 0, o = t; (r == 0 || r == this.redflowerID || r == this.yellowflowerID || r == this.bushID || r == this.redmushroomID || r == this.brownmushroomID || r == this.glassID || r == this.leafID || r == this.emptySpongeID) && o >= 0;) {
              o -= 1;
              r = k.world.getBlockID(e, o, i);
            }
            if (Math.floor(o / g) != Math.floor(n / g)) {
              k.world.setBlockID(0, e, o, i);
              k.world.setBlockID(r, e, o, i);
            }
            this.lightDepths[e][i] = o;
            return 1;
          }
          return 0.6;
        };
        var H = function e() {
          var t = false;
          if (T.hostInfo && T.hostInfo.spawnPoint != null && T.hostInfo.spawnPoint != null) {
            t = true;
          }
          if (t) {
            k.entities.setPosition(k.playerEntity, T.hostInfo.spawnPoint.x, T.hostInfo.spawnPoint.y, T.hostInfo.spawnPoint.z);
          } else {
            for (var i = 0, n = 0; i < v && n < 50;) {
              var r = Math.floor(C - _ / 4 + Math.random() * (_ / 2)) + 0.5;
              var o = Math.floor(C - _ / 4 + Math.random() * (_ / 2)) + 0.5;
              var a = k.pick([r, 100, o], [0, -1, 0], 1000, true);
              if (a != null) {
                i = a.position[1];
              }
              ++n;
            }
            if (n >= 50) {
              setTimeout(e, 100);
              return;
            }
            k.entities.setPosition(k.playerEntity, a.position[0], a.position[1] + 1, a.position[2]);
          }
          m.hide();
          T.updateResetPosition();
          T.playerSpawned = true;
          setTimeout(function () {
            k.entities.setPhysicsInterpolation(k.playerEntity, true);
          }, 100);
        };
        var W = require("./504.js")(k);
        require("./505.js")(k);
        require("./506.js")(k, g);
        var X = require("./507.js");
        var Y = require("./508.js");
        var K = ["grass", "dirt", "grass_dirt", "stone", "wood", "rock", "bedrock", "sand", "gravel", "tree_top", "tree_side", "lava", "rock_gold", "rock_bronze", "rock_coal", "gold", "sponge", "color0", "color1", "color2", "color3", "color4", "color5", "color6", "color7", "color8", "color9", "color10", "color11", "color12", "color13", "color14", "color15"];
        var Q = ["leaves_opaque", "glass", "water", "bush", "red_flower", "yellow_flower", "red_mushroom", "brown_mushroom"];
        for (L = 0; L < K.length; L++) {
          var q = null;
          if ((Z = K[L]) == "lava") {
            q = [0.4, 0, 0, 0.95];
          }
          k.registry.registerMaterial(Z, q, Z + ".png");
        }
        for (L = 0; L < Q.length; L++) {
          var Z;
          q = null;
          if ((Z = Q[L]) == "water") {
            q = [0, 0, 0.4, 0.85];
          }
          k.registry.registerMaterial(Z, q, Z + ".png", true);
        }
        k.registry.registerMaterial("empty_sponge", [0, 0, 0, 0], null, true);
        var J = [];
        var $ = [null, null, null, 8, 5, 6, 15, 16];
        for (L = 3; L < 8; L++) {
          var ee = Q[L];
          var te = X(k);
          (oe = k.rendering.makeStandardMaterial(ee + "Mat")).diffuseTexture = new BABYLON.Texture("assets/textures/" + ee + ".png", scene, true, true, 1);
          oe.diffuseTexture.hasAlpha = true;
          oe.diffuseTexture.getAlphaFromRGB = true;
          te.material = oe;
          var ie = $[L];
          var ne = k.registry.registerBlock(ie, {
            material: [null, ee, null, null, null, null],
            opaque: false,
            blockMesh: te
          });
          J.push(ne);
        }
        this.grassID = k.registry.registerBlock(1, {
          material: ["grass", "dirt", "grass_dirt"]
        });
        this.stoneID = k.registry.registerBlock(2, {
          material: "stone"
        });
        this.dirtID = k.registry.registerBlock(3, {
          material: "dirt"
        });
        this.woodID = k.registry.registerBlock(4, {
          material: "wood"
        });
        this.redflowerID = J[1];
        this.yellowflowerID = J[2];
        this.waterID = k.registry.registerBlock(7, {
          material: "water",
          opaque: false,
          solid: false,
          fluid: true,
          fluidDensity: 1,
          viscosity: 0.5
        });
        this.bushID = J[0];
        this.rockID = k.registry.registerBlock(9, {
          material: "rock"
        });
        this.bedrockID = k.registry.registerBlock(10, {
          material: "bedrock"
        });
        this.sandID = k.registry.registerBlock(11, {
          material: "sand"
        });
        this.gravelID = k.registry.registerBlock(12, {
          material: "gravel"
        });
        this.treeID = k.registry.registerBlock(13, {
          material: ["tree_top", "tree_top", "tree_side"]
        });
        this.leafID = k.registry.registerBlock(14, {
          material: "leaves_opaque",
          opaque: false
        });
        this.redmushroomID = J[3];
        this.brownmushroomID = J[4];
        this.lavaID = k.registry.registerBlock(17, {
          material: "lava",
          solid: false,
          fluid: true,
          fluidDensity: 1,
          viscosity: 0.5
        });
        this.rockGoldID = k.registry.registerBlock(18, {
          material: "rock_gold"
        });
        this.rockbronzeID = k.registry.registerBlock(19, {
          material: "rock_bronze"
        });
        this.rockcoalID = k.registry.registerBlock(20, {
          material: "rock_coal"
        });
        this.goldID = k.registry.registerBlock(21, {
          material: "gold"
        });
        this.spongeID = k.registry.registerBlock(22, {
          material: "sponge"
        });
        this.glassID = k.registry.registerBlock(23, {
          material: "glass",
          opaque: false
        });
        this.colorBlockArray = [];
        for (L = 0; L < 16; L++) {
          var re = k.registry.registerBlock(24 + L, {
            material: "color" + L
          });
          this.colorBlockArray.push(re);
        }
        this.emptySpongeID = k.registry.registerBlock(40, {
          material: "empty_sponge",
          opaque: false,
          solid: false
        });
        var oe;
        te = Y(k);
        (oe = k.rendering.makeStandardMaterial(ee + "Mat")).diffuseTexture = k.waterTexture;
        oe.alpha = 0.85;
        oe.useAlphaFromDiffuseTexture = true;
        oe.backFaceCulling = false;
        oe.disableLighting = true;
        oe.emissiveColor = new BABYLON.Color3(0.6, 0.6, 0.6);
        te.material = oe;
        this.waterHackID = k.registry.registerBlock(41, {
          material: [null, "water", null, null, null, null],
          opaque: false,
          solid: false,
          fluid: true,
          fluidDensity: 1,
          viscosity: 0.5,
          blockMesh: te
        });
        this.soundArray = [null, {
          id: "grass",
          volume: 0.9,
          pitch: 1
        }, {
          id: "stone",
          volume: 1,
          pitch: 1
        }, {
          id: "grass",
          volume: 0.8,
          pitch: 1
        }, {
          id: "wood",
          volume: 1,
          pitch: 1
        }, null, null, null, null, {
          id: "stone",
          volume: 1,
          pitch: 1
        }, null, {
          id: "gravel",
          volume: 0.8,
          pitch: 1
        }, {
          id: "gravel",
          volume: 0.8,
          pitch: 1
        }, {
          id: "wood",
          volume: 1,
          pitch: 1
        }, {
          id: "grass",
          volume: 1,
          pitch: 0.4
        }, null, null, null, {
          id: "stone",
          volume: 1,
          pitch: 1
        }, {
          id: "stone",
          volume: 1,
          pitch: 1
        }, {
          id: "stone",
          volume: 1,
          pitch: 1
        }, {
          id: "metal",
          volume: 0.7,
          pitch: 1
        }, {
          id: "cloth",
          volume: 1,
          pitch: 0.9
        }, {
          id: "metal",
          volume: 1,
          pitch: 1
        }, {
          id: "cloth",
          volume: 1,
          pitch: 1
        }, {
          id: "cloth",
          volume: 1,
          pitch: 1
        }, {
          id: "cloth",
          volume: 1,
          pitch: 1
        }, {
          id: "cloth",
          volume: 1,
          pitch: 1
        }, {
          id: "cloth",
          volume: 1,
          pitch: 1
        }, {
          id: "cloth",
          volume: 1,
          pitch: 1
        }, {
          id: "cloth",
          volume: 1,
          pitch: 1
        }, {
          id: "cloth",
          volume: 1,
          pitch: 1
        }, {
          id: "cloth",
          volume: 1,
          pitch: 1
        }, {
          id: "cloth",
          volume: 1,
          pitch: 1
        }, {
          id: "cloth",
          volume: 1,
          pitch: 1
        }, {
          id: "cloth",
          volume: 1,
          pitch: 1
        }, {
          id: "cloth",
          volume: 1,
          pitch: 1
        }, {
          id: "cloth",
          volume: 1,
          pitch: 1
        }, {
          id: "cloth",
          volume: 1,
          pitch: 1
        }, {
          id: "cloth",
          volume: 1,
          pitch: 1
        }];
        this.blockArray = [this.grassID, this.stoneID, this.dirtID, this.woodID, this.redflowerID, this.yellowflowerID, this.waterID, this.bushID, this.rockID, this.bedrockID, this.sandID, this.gravelID, this.treeID, this.leafID, this.redmushroomID, this.brownmushroomID, this.lavaID, this.rockGoldID, this.rockbronzeID, this.rockcoalID, this.goldID, this.spongeID, this.glassID];
        for (L = 0; L < this.colorBlockArray.length; L++) {
          this.blockArray.push(this.colorBlockArray[L]);
        }
        var ae = require("./509.js")(k, this.blockArray);
        ae.setBlock(j);
        window.addEventListener("beforeunload", function (e) {
          if (!!T.playerSpawned && !b && !E) {
            e.preventDefault();
            e.returnValue = "";
          }
        });
        document.addEventListener("mousewheel", Ae, false);
        document.addEventListener("DOMMouseScroll", Ae, false);
        k.inputs.down.on("fire", function () {
          if (k.targetedBlock) {
            var e = {
              targetedBlockBlockID: k.targetedBlock.blockID,
              targetedBlockPosition: k.targetedBlock.position,
              targetedBlockAdjacentPosition: k.targetedBlock.adjacent,
              chosenBlock: j,
              addMode: k.addMode
            };
            if (k.addMode) {
              e.localPlayer = true;
            }
            var t = T.handleFireEvent(e);
            delete e.localPlayer;
            if (T.player != null && t) {
              T.player.emitFireEvent(e);
            }
          }
        });
        k.inputs.down.on("mid-fire", function () {
          if (k.targetedBlock) {
            var e = k.targetedBlock.blockID;
            if (e == T.rockcoalID || e == T.rockbronzeID || e == T.rockGoldID) {
              return;
            }
            if (e == 1) {
              e = 3;
            }
            U.pick(e);
            j = e - 1;
            ae.setBlock(j);
          }
        });
        k.inputs.down.on("alt-fire", function () {
          if (k.addMode) {
            k.addMode = false;
          } else {
            k.addMode = true;
            ae.setBlock(j);
          }
          k.resetTargetBlock();
          k.emit("targetBlockChanged", k.targetedBlock);
        });
        document.addEventListener("keydown", function (e) {
          var t = e.keyCode;
          if (t == 8) {
            e.preventDefault();
          }
          if (e.ctrlKey) {
            e.preventDefault();
          }
          if (!z.isOpen && se) {
            se = false;
            if (t == 27 && c.isOpen) {
              c.close();
            } else {
              if (t == 27) {
                if (G.isOpen) {
                  G.close();
                } else {
                  G.open();
                  if (V.isOpen) {
                    V.close();
                  }
                }
              }
              if (!G.isOpen && (!c || !c.isOpen) && t >= 49 && t <= 57) {
                var i = t - 49;
                U.setIndex(i);
                j = U.currentId - 1;
                ae.setBlock(j);
              }
            }
          }
        }, false);
        document.addEventListener("keyup", function (e) {
          se = true;
        }, false);
        var se = true;
        k.inputs.down.on("build", function (e, t) {
          if (!G.isOpen && !c.isOpen) {
            V.open();
          }
        });
        k.inputs.down.on("chat", function (e, t) {
          if (!G.isOpen && !c.isOpen) {
            if (V.isOpen) {
              V.close();
            }
            c.open();
          }
        });
        k.inputs.down.on("fog", function (e, t) {
          if (!G.isOpen && !c.isOpen) {
            ye();
          }
        });
        k.inputs.down.on("saveLoc", function (e, t) {
          if (!G.isOpen && !c.isOpen) {
            T.updateResetPosition();
          }
        });
        k.inputs.down.on("loadLoc", function (e, t) {
          if (!G.isOpen && !c.isOpen) {
            T.applyResetPosition();
          }
        });
        k.inputs.down.on("spawnSteve", function (e, t) {
          if (!G.isOpen && !c.isOpen) {
            T.spawnSteve();
          }
        });
        var ce = false;
        document.addEventListener("pointerlockchange", function (e) {
          var t = false;
          if (c) {
            t = c.isOpen;
          }
          if (document.pointerLockElement != null || !ce || V.isOpen || t || z.isOpen) {
            ce = true;
            k.inputs.state.forward = false;
            k.inputs.state.backward = false;
            k.inputs.state.left = false;
            k.inputs.state.right = false;
            if (t && se) {
              c.close();
            }
          } else {
            G.open();
          }
        }, false);
        window.addEventListener("resize", function (e) {
          G.resize();
          m.resize();
          z.resize();
          U.resize();
          if (c) {
            c.resize();
          }
          if (k.version) {
            k.version.resize();
          }
          V.resize();
        });
        k.on("setPreviewBlock", function (e) {
          j = e - 1;
          ae.setBlock(j);
        });
        var ue = {
          position: [D.playerStart[0], D.playerStart[1], D.playerStart[2]],
          rotation: [0, 0, 0]
        };
        this.setPlayerPosition = function (e) {
          var t = k.playerEntity;
          k.entities.setPhysicsInterpolation(t, false);
          k.entities.setPosition(t, e[0], e[1] + 0.5, e[2]);
          setTimeout(function () {
            k.entities.setPhysicsInterpolation(t, true);
          }, 100);
        };
        this.updateResetPosition = function () {
          var e = k.playerEntity;
          var t = k.entities.getPosition(e);
          ue.position[0] = t[0];
          ue.position[1] = t[1];
          ue.position[2] = t[2];
          ue.rotation[0] = 0;
          ue.rotation[1] = k.rendering._rotationHolder.rotation.y;
          ue.rotation[2] = 0;
          T.applyResetPosition();
        };
        this.applyResetPosition = function () {
          k.entities.setPhysicsInterpolation(k.playerEntity, false);
          var e = k.playerEntity;
          k.entities.setPosition(e, ue.position[0], ue.position[1] + 0.5, ue.position[2]);
          k.rendering._rotationHolder.rotation.x = ue.rotation[0];
          k.rendering._rotationHolder.rotation.y = ue.rotation[1];
          k.rendering._rotationHolder.rotation.z = ue.rotation[2];
          setTimeout(function () {
            k.entities.setPhysicsInterpolation(k.playerEntity, true);
          }, 100);
        };
        this.steveArray = [];
        this.spawnSteve = function () {
          var e = k.entities.getPositionData(k.playerEntity);
          var t = require("./510.js");
          var n = e.position[0];
          var r = e.position[1] + 0.5;
          var o = e.position[2];
          var a = t(k, n, r, o);
          T.steveArray.push(a);
        };
        var le = 250;
        var he = 0;
        var fe = [];
        function de(e, t) {
          fe.push({
            func: e,
            args: t
          });
        }
        var pe = 1500;
        var me = 0;
        var ge = [];
        function _e(e, t) {
          ge.push({
            func: e,
            args: t
          });
        }
        this.checkWaterBelowAdd = function (e, t, i) {
          var n = this.waterID;
          if (this.shouldWaterHaveSurface(e, t, i)) {
            n = this.waterHackID;
          }
          this.setBlock(n, e, t, i);
          var r = k.world.getBlockID(e - 1, t, i);
          var o = k.world.getBlockID(e + 1, t, i);
          var a = k.world.getBlockID(e, t, i + 1);
          var s = k.world.getBlockID(e, t, i - 1);
          if (r == this.waterID || r == this.waterHackID) {
            n = this.waterID;
            var c = k.world.getBlockID(e - 1, t + 1, i);
            if (this.shouldWaterHaveSurface(e - 1, t, i) && c != 0) {
              n = this.waterHackID;
            }
            this.setBlock(n, e - 1, t, i);
          }
          if (o == this.waterID || o == this.waterHackID) {
            n = this.waterID;
            var u = k.world.getBlockID(e + 1, t + 1, i);
            if (this.shouldWaterHaveSurface(e + 1, t, i) && u != 0) {
              n = this.waterHackID;
            }
            this.setBlock(n, e + 1, t, i);
          }
          if (a == this.waterID || a == this.waterHackID) {
            n = this.waterID;
            var l = k.world.getBlockID(e, t + 1, i + 1);
            if (this.shouldWaterHaveSurface(e, t, i + 1) && l != 0) {
              n = this.waterHackID;
            }
            this.setBlock(n, e, t, i + 1);
          }
          if (s == this.waterID || s == this.waterHackID) {
            n = this.waterID;
            var h = k.world.getBlockID(e, t + 1, i - 1);
            if (this.shouldWaterHaveSurface(e, t, i - 1) && h != 0) {
              n = this.waterHackID;
            }
            this.setBlock(n, e, t, i - 1);
          }
        };
        this.checkWaterHackBelowDestroy = function (e, t, i) {
          if (k.world.getBlockID(e, t, i) == this.waterHackID) {
            this.addBlock(this.waterID, e, t, i);
          }
          var n;
          var r = k.world.getBlockID(e - 1, t, i);
          var o = k.world.getBlockID(e + 1, t, i);
          var a = k.world.getBlockID(e, t, i + 1);
          var s = k.world.getBlockID(e, t, i - 1);
          if (r == this.waterID || r == this.waterHackID) {
            n = this.waterID;
            var c = k.world.getBlockID(e - 1, t + 1, i);
            if (this.shouldWaterHaveSurface(e - 1, t, i) && c != 0) {
              n = this.waterHackID;
            }
            this.setBlock(n, e - 1, t, i);
          }
          if (o == this.waterID || o == this.waterHackID) {
            n = this.waterID;
            var u = k.world.getBlockID(e + 1, t + 1, i);
            if (this.shouldWaterHaveSurface(e + 1, t, i) && u != 0) {
              n = this.waterHackID;
            }
            this.setBlock(n, e + 1, t, i);
          }
          if (a == this.waterID || a == this.waterHackID) {
            n = this.waterID;
            var l = k.world.getBlockID(e, t + 1, i + 1);
            if (this.shouldWaterHaveSurface(e, t, i + 1) && l != 0) {
              n = this.waterHackID;
            }
            this.setBlock(n, e, t, i + 1);
          }
          if (s == this.waterID || s == this.waterHackID) {
            n = this.waterID;
            var h = k.world.getBlockID(e, t + 1, i - 1);
            if (this.shouldWaterHaveSurface(e, t, i - 1) && h != 0) {
              n = this.waterHackID;
            }
            this.setBlock(n, e, t, i - 1);
          }
        };
        this.shouldWaterHaveSurface = function (e, t, i) {
          var n = k.world.getBlockID(e, t + 1, i);
          var r = k.world.getBlockID(e - 1, t + 1, i);
          var o = k.world.getBlockID(e + 1, t + 1, i);
          var a = k.world.getBlockID(e, t + 1, i + 1);
          var s = k.world.getBlockID(e, t + 1, i - 1);
          return (n == 0 || r == 0 || o == 0 || a == 0 || s == 0) && n != this.waterID && r != this.waterID && o != this.waterID && a != this.waterID && s != this.waterID && n != this.waterHackID && r != this.waterHackID && o != this.waterHackID && a != this.waterHackID && s != this.waterHackID;
        };
        this.addWater = function (e, t, i) {
          if (e < 0 || e >= k.worldSize - 1 || i < 0 || i >= k.worldSize - 1) {
            return false;
          }
          var n = this.waterID;
          var r = k.world.getBlockID(e, t + 1, i);
          if (this.shouldWaterHaveSurface(e, t, i) && r != 0 && r != this.emptySpongeID) {
            n = this.waterHackID;
          }
          this.addBlock(this.waterID, e, t, i);
          if (n != this.waterID) {
            this.addBlock(n, e, t, i);
            var o = k.world.getBlockID(e - 1, t, i);
            var a = k.world.getBlockID(e + 1, t, i);
            var s = k.world.getBlockID(e, t, i + 1);
            var c = k.world.getBlockID(e, t, i - 1);
            var u = k.world.getBlockID(e - 1, t + 1, i);
            var l = k.world.getBlockID(e + 1, t + 1, i);
            var h = k.world.getBlockID(e, t + 1, i + 1);
            var f = k.world.getBlockID(e, t + 1, i - 1);
            if (o == this.waterID && u != 0) {
              k.setBlock(n, e - 1, t, i);
              this.setBlockTilesArray(n, e - 1, t, i);
            }
            if (a == this.waterID && l != 0) {
              k.setBlock(n, e + 1, t, i);
              this.setBlockTilesArray(n, e - 1, t, i);
            }
            if (s == this.waterID && h != 0) {
              k.setBlock(n, e, t, i + 1);
              this.setBlockTilesArray(n, e - 1, t, i);
            }
            if (c == this.waterID && f != 0) {
              k.setBlock(n, e, t, i - 1);
              this.setBlockTilesArray(n, e - 1, t, i);
            }
          }
          var d = k.world.getBlockID(e, t - 1, i);
          if (d == this.grassID) {
            this.flagToRemoveGrass(e, t - 1, i);
          }
          if (d == this.lavaID) {
            this.setBlock(this.stoneID, e, t - 1, i);
          }
          if (d == this.waterHackID) {
            this.setBlock(this.waterID, e, t - 1, i);
          }
          return true;
        };
        this.addLava = function (e, t, i) {
          this.addBlock(this.lavaID, e, t, i);
          var n = k.world.getBlockID(e, t - 1, i);
          if (n == this.grassID) {
            this.flagToRemoveGrass(e, t - 1, i);
          }
          if (n == this.waterID) {
            this.setBlock(this.stoneID, e, t - 1, i);
          }
        };
        this.checkNeighbours = function (e, t, i, n) {
          if (!(e < 0) && !(e >= k.worldSize - 1) && !(i < 0) && !(i >= k.worldSize - 1) && k.world.getBlockID(e, t, i) == 0) {
            var r = k.world.getBlockID(e, t + 1, i);
            var o = k.world.getBlockID(e - 1, t, i);
            var a = k.world.getBlockID(e + 1, t, i);
            var s = k.world.getBlockID(e, t, i + 1);
            var c = k.world.getBlockID(e, t, i - 1);
            if (r == T.lavaID || o == T.lavaID || a == T.lavaID || s == T.lavaID || c == T.lavaID) {
              setTimeout(function () {
                T.addLava(e, t, i);
                _e(T.checkNeighboursAsLava, [e, t, i]);
              }, 1500);
            }
            if (r == T.waterID || o == T.waterID || a == T.waterID || s == T.waterID || c == T.waterID || r == T.waterHackID || o == T.waterHackID || a == T.waterHackID || s == T.waterHackID || c == T.waterHackID) {
              setTimeout(function () {
                if (T.addWater(e, t, i)) {
                  de(T.checkNeighboursAsWater, [e, t, i]);
                }
              }, 150);
            }
            if (n) {
              setTimeout(function () {
                T.checkWaterHackBelowDestroy(e, t - 1, i);
              }, 160);
            }
          }
        };
        this.checkNeighboursAsWater = function (e, t, i) {
          if (!(e <= 0) && !(e >= k.worldSize - 1) && !(i <= 0) && !(i >= k.worldSize - 1)) {
            var n = k.world.getBlockID(e, t - 1, i);
            var r = k.world.getBlockID(e - 1, t, i);
            var o = k.world.getBlockID(e + 1, t, i);
            var a = k.world.getBlockID(e, t, i + 1);
            var s = k.world.getBlockID(e, t, i - 1);
            if (n == 0 && T.addWater(e, t - 1, i)) {
              de(T.checkNeighboursAsWater, [e, t - 1, i]);
            }
            if (r == 0 && T.addWater(e - 1, t, i)) {
              de(T.checkNeighboursAsWater, [e - 1, t, i]);
            }
            if (o == 0 && T.addWater(e + 1, t, i)) {
              de(T.checkNeighboursAsWater, [e + 1, t, i]);
            }
            if (a == 0 && T.addWater(e, t, i + 1)) {
              de(T.checkNeighboursAsWater, [e, t, i + 1]);
            }
            if (s == 0 && T.addWater(e, t, i - 1)) {
              de(T.checkNeighboursAsWater, [e, t, i - 1]);
            }
          }
        };
        this.checkNeighboursAsLava = function (e, t, i) {
          if (!(e < 0) && !(e > k.worldSize - 1) && !(i < 0) && !(i > k.worldSize - 1)) {
            var n = k.world.getBlockID(e, t - 1, i);
            var r = k.world.getBlockID(e - 1, t, i);
            var o = k.world.getBlockID(e + 1, t, i);
            var a = k.world.getBlockID(e, t, i + 1);
            var s = k.world.getBlockID(e, t, i - 1);
            if (n == 0) {
              T.addLava(e, t - 1, i);
              _e(T.checkNeighboursAsLava, [e, t - 1, i]);
            }
            if (r == 0) {
              T.addLava(e - 1, t, i);
              _e(T.checkNeighboursAsLava, [e - 1, t, i]);
            }
            if (o == 0) {
              T.addLava(e + 1, t, i);
              _e(T.checkNeighboursAsLava, [e + 1, t, i]);
            }
            if (a == 0) {
              T.addLava(e, t, i + 1);
              _e(T.checkNeighboursAsLava, [e, t, i + 1]);
            }
            if (s == 0) {
              T.addLava(e, t, i - 1);
              _e(T.checkNeighboursAsLava, [e, t, i - 1]);
            }
          }
        };
        this.flagToGrowGrass = function (e, t, i) {
          var n = P + Math.random() * (R - P);
          setTimeout(function () {
            if (k.world.getBlockID(e, t, i) == T.dirtID) {
              var n = T.checkUpForBlocker(e, t, i);
              if (n == 0 || n == T.redflowerID || n == T.yellowflowerID || n == T.bushID || n == T.redmushroomID || n == T.brownmushroomID || n == T.glassID || n == T.leafID) {
                T.setBlock(T.grassID, e, t, i);
              }
            }
          }, n);
        };
        this.flagToRemoveGrass = function (e, t, i) {
          var n = M + Math.random() * (O - M);
          setTimeout(function () {
            if (k.world.getBlockID(e, t, i) == T.grassID) {
              var n = T.checkUpForBlocker(e, t, i);
              if (n != 0 && n != T.redflowerID && n != T.yellowflowerID && n != T.bushID && n != T.redmushroomID && n != T.brownmushroomID && n != T.glassID && n != T.leafID) {
                T.setBlock(T.dirtID, e, t, i);
              }
            }
          }, n);
        };
        this.checkBelowFoilage = function (e, t, i) {
          var n = w + Math.random() * (I - w);
          setTimeout(function () {
            var n = k.world.getBlockID(e, t, i);
            if (n == T.redflowerID || n == T.yellowflowerID || n == T.bushID || n == T.redmushroomID || n == T.brownmushroomID) {
              var r = k.world.getBlockID(e, t - 1, i);
              if (r != T.grassID && r != T.dirtID) {
                T.setBlock(0, e, t, i);
                de(T.checkNeighbours, [e, t, i]);
              }
            }
          }, n);
        };
        this.checkAboveFoilage = function (e, t, i) {
          var n = w + Math.random() * (I - w);
          setTimeout(function () {
            var n = k.world.getBlockID(e, t, i);
            if ((n == T.redflowerID || n == T.yellowflowerID || n == T.bushID || n == T.redmushroomID || n == T.brownmushroomID) && T.getBrightness(e, t, i) < 1) {
              T.setBlock(0, e, t, i);
              de(T.checkNeighbours, [e, t, i]);
              var r = k.world.getBlockID(e, t + 1, i);
              if (r == T.sandID || r == T.gravelID) {
                T.checkDownSandGravel(e, t + 1, i, r);
              }
            }
          }, n);
        };
        this.checkDownForGrass = function (e, t, i) {
          for (var n = 0, r = t; (n == 0 || n == this.redflowerID || n == this.yellowflowerID || n == this.bushID || n == this.redmushroomID || n == this.brownmushroomID || n == this.glassID || n == this.leafID) && r >= 0;) {
            r -= 1;
            if ((n = k.world.getBlockID(e, r, i)) == this.redflowerID || n == this.yellowflowerID || n == this.bushID || n == this.redmushroomID || n == this.brownmushroomID) {
              T.checkAboveFoilage(e, r, i);
            }
          }
          if (n == this.grassID) {
            this.flagToRemoveGrass(e, r, i);
          }
        };
        this.checkDownForDirt = function (e, t, i) {
          for (var n = 0, r = t; (n == 0 || n == this.redflowerID || n == this.yellowflowerID || n == this.bushID || n == this.redmushroomID || n == this.brownmushroomID || n == this.glassID || n == this.leafID) && r >= 0;) {
            r -= 1;
            n = k.world.getBlockID(e, r, i);
          }
          if (n == this.dirtID) {
            this.flagToGrowGrass(e, r, i);
          }
        };
        this.checkDownSandGravel = function (e, t, i, n) {
          for (var r = 0, o = t; (r == 0 || r == this.waterID || r == this.waterHackID || r == this.lavaID || r == this.emptySpongeID) && o >= 0;) {
            o -= 1;
            r = k.world.getBlockID(e, o, i);
          }
          if (r != 0) {
            T.setBlock(0, e, t, i);
            T.setBlock(n, e, o + 1, i);
            var a = k.world.getBlockID(e, t + 1, i);
            if (a == T.sandID || a == T.gravelID) {
              T.checkDownSandGravel(e, t + 1, i, a);
            }
            T.removeBlockCheckLit(e, t, i);
            T.checkNeighbours(e, t, i, false);
          }
        };
        this.checkUpForBlocker = function (e, t, i) {
          for (var n = 0, r = t; (n == 0 || n == this.redflowerID || n == this.yellowflowerID || n == this.bushID || n == this.redmushroomID || n == this.brownmushroomID || n == this.glassID || n == this.leafID) && r < 64;) {
            r += 1;
            n = k.world.getBlockID(e, r, i);
          }
          return n;
        };
        var ve = {};
        this.updateRemainingSponges = function () {
          for (var e in ve) {
            var t = ve[e];
            T.checkAddSponge(t.x, t.y, t.z, false);
          }
        };
        this.checkAddSponge = function (e, t, i, n) {
          if (n || n == null) {
            ve["s" + e + t + i] = {
              x: e,
              y: t,
              z: i
            };
          }
          var r = Math.max(e - 2, 1);
          var o = Math.min(e + 2, _ - 3);
          var a = Math.max(i - 2, 1);
          var s = Math.min(i + 2, _ - 3);
          for (var c = t - 2; c <= t + 2; c++) {
            for (var u = r; u <= o; u++) {
              for (var l = a; l <= s; l++) {
                var h = k.world.getBlockID(u, c, l);
                if (h == T.waterID || h == 0) {
                  T.setBlock(T.emptySpongeID, u, c, l);
                  T.removeBlockCheckLit(u, c, l);
                }
              }
            }
          }
        };
        this.checkRemoveSponge = function (e, t, i) {
          delete ve["s" + e + t + i];
          var n = Math.max(e - 2, 1);
          var r = Math.min(e + 2, _ - 3);
          var o = Math.max(i - 2, 1);
          var a = Math.min(i + 2, _ - 3);
          for (var s = t - 2; s <= t + 2; s++) {
            for (var c = n; c <= r; c++) {
              for (var u = o; u <= a; u++) {
                var l;
                l = c == e - 2 || c == e + 2 || u == i - 2 || u == i + 2;
                if (k.world.getBlockID(c, s, u) == T.emptySpongeID) {
                  T.setBlock(0, c, s, u);
                  if (l) {
                    de(T.checkNeighbours, [c, s, u]);
                  }
                }
              }
            }
          }
          T.updateRemainingSponges();
        };
        function ye() {
          k.settings.drawDistance++;
          if (k.settings.drawDistance > 3) {
            k.settings.drawDistance = 0;
          }
          be(k.settings.drawDistance);
          k.emit("saveSettings");
        }
        k.on("cycleDrawDistance", ye);
        function be(e) {
          k.settings.drawDistance = e;
          switch (e) {
            case 0:
              k.rendering.fogWorld = 0.002;
              k.rendering.fogWater = 0.08;
              k.rendering.fogLava = 0.2;
              k.rendering._camera.maxZ = 800;
              break;
            case 1:
              k.rendering.fogWorld = 0.008;
              k.rendering.fogWater = 0.08;
              k.rendering.fogLava = 0.2;
              k.rendering._camera.maxZ = 200;
              break;
            case 2:
              k.rendering.fogWorld = 0.05;
              k.rendering.fogWater = 0.1;
              k.rendering.fogLava = 0.2;
              k.rendering._camera.maxZ = 50;
              break;
            case 3:
              k.rendering.fogWorld = 0.2;
              k.rendering.fogWater = 0.2;
              k.rendering.fogLava = 0.2;
              k.rendering._camera.maxZ = 10;
          }
          k.rendering._camLocBlock += 1;
        }
        be(k.settings.drawDistance);
        k.on("toggleMusic", function () {
          if (k.settings.music) {
            k.settings.music = false;
            T.soundPlayer.setMusicVolume(0);
          } else {
            k.settings.music = true;
            T.soundPlayer.setMusicVolume(1);
          }
          T.soundPlayer.musicOn = k.settings.music;
          k.emit("saveSettings");
        });
        k.on("toggleSound", function () {
          if (k.settings.sound) {
            k.settings.sound = false;
          } else {
            k.settings.sound = true;
          }
          T.soundPlayer.soundOn = k.settings.sound;
          k.emit("saveSettings");
        });
        k.on("toggleInvertMouse", function () {
          if (k.settings.invert) {
            k.settings.invert = false;
          } else {
            k.settings.invert = true;
          }
          k.cameraControls.inverseY = k.settings.invert;
          k.emit("saveSettings");
        });
        k.on("toggleFps", function () {
          if (k.settings.fps) {
            k.settings.fps = false;
          } else {
            k.settings.fps = true;
          }
          k.version.showFps = k.settings.fps;
          k.version.lastRedraw = 0;
          k.version.redraw();
          k.emit("saveSettings");
        });
        k.on("saveSettings", function () {
          localStorage.setItem("settings", JSON.stringify(k.settings));
        });
        setInterval(function () {
          if (t.player != null) {
            var e = k.entities.getPositionData(k.playerEntity);
            var i = k.rendering._rotationHolder.rotation;
            t.player.setPosition({
              x: e.position[0],
              y: e.position[1],
              z: e.position[2]
            }, i, t.playerSpawned);
          }
        }, 50);
        k.setName = function (e) {
          if (T.setName) {
            T.setName(e);
          }
        };
        this.onHostDisconnect = function () {
          if (!E) {
            if (this.worldInitialized) {
              if (G.isOpen) {
                G.close();
              }
              if (c.isOpen) {
                c.close();
              }
              if (V.isOpen) {
                V.close();
              }
            }
            if (z) {
              z.show(3);
            }
            b = true;
          }
        };
        this.onHostFull = function () {
          if (z) {
            z.show(2);
          }
        };
        this.onKicked = function () {
          E = true;
          if (z) {
            z.show(5);
          }
        };
        this.addPlayer = function (e, t, n, r, o) {
          return require("./512.js")(k, e, t, n, r, o);
        };
        this.getPlayerPosition = function () {
          return k.entities.getPosition(k.playerEntity);
        };
        this.getPlayerRotation = function () {
          return k.rendering._rotationHolder.rotation;
        };
        this.setBlock = function (e, t, i, n) {
          var r = t.length ? t : [t, i, n];
          this.setBlockTilesArray(e, r);
          k.setBlock(e, r);
          if (this.changedBlockHandler !== undefined && this.changedBlockHandler !== null) {
            this.changedBlockHandler.setBlock(r, e);
          }
        };
        this.addBlock = function (e, t, i, n) {
          var r = t.length ? t : [t, i, n];
          var o = !!t.length && i;
          this.setBlockTilesArray(e, r);
          return !!k.addBlock(e, r, o) && (this.changedBlockHandler !== undefined && this.changedBlockHandler !== null && this.changedBlockHandler.addBlock(r, e), e != this.leafID && e != this.glassID && e != this.redflowerID && e != this.yellowflowerID && e != this.bushID && e != this.redmushroomID && e != this.brownmushroomID && this.addBlockCheckLit(r[0], r[1], r[2]), true);
        };
        this.handleChangedBlocks = function (e) {
          for (var t in e) {
            var i = e[t];
            this.setBlockTilesArray(i.bt, i.p);
            if (this.worldInitialized) {
              if (i.add) {
                this.addBlock(i.bt, i.p);
              } else {
                this.setBlock(i.bt, i.p);
                if (i.bt == 0) {
                  this.removeBlockCheckLit(i.p[0], i.p[1], i.p[2]);
                }
              }
            }
          }
          if (this.worldGenerated && !this.worldInitialized) {
            Ee();
          }
        };
        this.syncSavedWorld = function () {
          var e = n.default.getInstance().getChangedBlocks();
          for (var t in e) {
            var i = e[t];
            this.setBlockTilesArray(i.bt, i.p);
          }
        };
        this.setBlockTilesArray = function (e, t, i, n) {
          if (y) {
            var r = t.length ? t : [t, i, n];
            y[(r[1] * _ + r[2]) * _ + r[0]] = e;
          }
        };
        this.updateChatLog = function (e) {
          if (c !== undefined) {
            c.update(e);
          }
        };
      } else {
        console.log("seed must be an integer.");
      }
      function Ee() {
        (function () {
          for (var e = 0; e < _; ++e) {
            for (var t = 0; t < 64; ++t) {
              for (var i = 0; i < _; ++i) {
                var n = e;
                var r = t;
                var o = i;
                var a = y[(r * _ + o) * _ + n];
                var s = 0;
                if (T.lightDepths[n][o] != null) {
                  s = T.lightDepths[n][o];
                }
                if (a != 0 && a != T.redflowerID && a != T.yellowflowerID && a != T.bushID && a != T.redmushroomID && a != T.brownmushroomID && a != T.glassID && a != T.leafID && a != T.emptySpongeID && r >= s) {
                  s = r;
                }
                T.lightDepths[n][o] = s;
              }
            }
          }
        })();
        k.world.on("worldDataNeeded", Te);
        k.setPaused(false);
        c = o(k);
        k.version = d();
        k.version.showFps = k.settings.fps;
        k.entities.setPhysicsInterpolation(k.playerEntity, false);
        setTimeout(H, 100);
        T.worldInitialized = true;
        if (k.hostInfo.gameFull) {
          if (G.isOpen) {
            G.close(true);
          }
          z.show(2);
        }
        if (A.get("host") != null) {
          if (G.isOpen) {
            G.close(true);
          }
          if (T.noWebrtcJoin) {
            z.show(6);
          } else {
            z.show(0);
          }
        } else if (A.get("join") != null) {
          if (G.isOpen) {
            G.close(true);
          }
          z.show(1);
        }
      }
      function Te(e, t, i, n, r) {
        var o = e.split("|");
        var a = parseInt(o[0], 10);
        var s = parseInt(o[1], 10);
        var c = parseInt(o[2], 10);
        var u = a * g;
        var l = s * g;
        var h = c * g;
        var f = false;
        if (a < 0 || s < 0 || c < 0) {
          f = true;
        }
        if (a >= _ / g || s >= 64 / g || c >= _ / g) {
          f = true;
        }
        if (f) {
          var d = T.bedrockID;
          for (var p = 0; p < t.shape[0]; ++p) {
            for (var m = 0; m < t.shape[1]; ++m) {
              for (var b = 0; b < t.shape[2]; ++b) {
                d = 0;
                if ((E = m - 1 + l) <= v) {
                  d = T.waterID;
                }
                if (E <= v - 2) {
                  d = T.bedrockID;
                }
                t.set(p, m, b, d);
              }
            }
          }
          k.world.setChunkData(e, t);
        } else {
          d = T.bedrockID;
          p = 0;
          for (; p < t.shape[0]; ++p) {
            for (m = 0; m < t.shape[1]; ++m) {
              for (b = 0; b < t.shape[2]; ++b) {
                var E;
                var A = p - 1 + u;
                var x = b - 1 + h;
                if ((d = y[((E = m - 1 + l) * _ + x) * _ + A]) == null || E == 0) {
                  d = T.bedrockID;
                }
                if (A < 0 || x < 0 || p + u >= _ || b + h >= _) {
                  d = 0;
                  if (E <= v) {
                    d = T.waterID;
                  }
                  if (E <= v - 2) {
                    d = T.bedrockID;
                  }
                }
                t.set(p, m, b, d);
              }
            }
          }
          k.world.setChunkData(e, t);
        }
      }
      function Ae(e) {
        if (e.ctrlKey) {
          e.preventDefault();
        }
      }
    }
  }, {
    key: "handleFireEvent",
    value: function (e) {
      var t = e.targetedBlockBlockID;
      var i = e.targetedBlockPosition;
      var n = e.targetedBlockAdjacentPosition;
      var r = e.addMode;
      var o = e.chosenBlock;
      var a = e.localPlayer;
      if (typeof noa == "undefined") {
        if (r) {
          this.setBlockTilesArray(this.blockArray[o], n);
        } else {
          this.setBlockTilesArray(0, i);
        }
        return false;
      }
      if (r) {
        if (n[1] >= noa.worldHeight) {
          return false;
        }
        var s = noa.world.getBlockID(n[0], n[1], n[2]);
        if (!this.addBlock(this.blockArray[o], n, a)) {
          return false;
        }
        var c = this.blockArray[o];
        if (c == this.dirtID) {
          this.flagToGrowGrass(n[0], n[1], n[2]);
        }
        this.checkDownForGrass(n[0], n[1], n[2]);
        if (((v = noa.world.getBlockID(n[0], n[1] - 1, n[2])) == this.waterID || v == this.waterHackID) && s == 0) {
          this.checkWaterBelowAdd(n[0], n[1] - 1, n[2]);
        }
        if (c == this.sandID || c == this.gravelID) {
          this.checkDownSandGravel(n[0], n[1], n[2], c);
        }
        if (c == this.spongeID) {
          this.checkAddSponge(n[0], n[1], n[2]);
        }
        if (c == this.redflowerID || c == this.yellowflowerID || c == this.bushID || c == this.redmushroomID || c == this.brownmushroomID) {
          if (v != this.dirtID && v != this.grassID) {
            this.checkBelowFoilage(n[0], n[1], n[2]);
          }
          this.checkAboveFoilage(n[0], n[1], n[2]);
        }
        return true;
      }
      if (t != this.bedrockID) {
        var u = noa.registry.getBlockFaceMaterialAccessor()(t, 0);
        var l = noa.registry._textures[u];
        this.setBlock(0, i);
        var h = i;
        var f = this.removeBlockCheckLit(h[0], h[1], h[2]);
        var d = new BABYLON.Vector3(h[0], h[1], h[2]);
        var p = BABYLON.Vector3.Distance(noa.rendering._cameraHolder.position, d);
        if (l != null && p < 15) {
          this.addParticles("debris", l, f).mesh.position.copyFromFloats(h[0] + 0.5, h[1] + 0.5, h[2] + 0.5);
        }
        this.checkDownForDirt(i[0], i[1], i[2]);
        if (t == this.spongeID) {
          this.checkRemoveSponge(i[0], i[1], i[2]);
        }
        var m = noa.world.getBlockID(h[0], h[1] + 1, h[2]);
        if ((t == this.dirtID || t == this.grassID) && (m == this.redflowerID || m == this.yellowflowerID || m == this.bushID || m == this.redmushroomID || m == this.brownmushroomID)) {
          this.checkBelowFoilage(i[0], i[1] + 1, i[2]);
        }
        if (m == this.sandID || m == this.gravelID) {
          this.checkDownSandGravel(i[0], i[1] + 1, i[2], m);
        }
        var g = this.soundArray[t];
        if (g != null && p < 15) {
          var _ = 1 - p / 25;
          this.soundPlayer.play(g.id, g.volume * _, g.pitch);
        }
        var v;
        var y = false;
        if ((v = noa.world.getBlockID(h[0], h[1] - 1, h[2])) == this.waterID || v == this.waterHackID) {
          y = true;
        }
        this.checkNeighbours(i[0], i[1], i[2], y);
        return true;
      }
    }
  }, {
    key: "setChangedBlockHandler",
    value: function (e) {
      this.changedBlockHandler = e;
    }
  }, {
    key: "setPlayer",
    value: function (e) {
      this.player = e;
    }
  }, {
    key: "setHostInfo",
    value: function (e) {
      this.hostInfo = e;
      if (this.hostInfo.gameFull || this.hostInfo.noSuchGame) {
        if (!t) {
          var t = require("./194.js")({});
        }
        if (this.hostInfo.noSuchGame) {
          t.show(4);
          document.body.style.overflow = "hidden";
        } else {
          t.show(2);
        }
        window.addEventListener("resize", function (e) {
          t.resize();
        });
      }
    }
  }, {
    key: "getPlayerNames",
    value: function () {
      return this.network.getSpawnedPlayerNames();
    }
  }, {
    key: "kickPlayer",
    value: function (e) {
      return this.network.kickPlayer(e);
    }
  }, {
    key: "teleportToPlayer",
    value: function (e) {
      for (var t in this.network.state.players) {
        if (this.network.state.players[t].state.name === e) {
          var i = this.network.state.players[t].state.position;
          noa.entities.setPhysicsInterpolation(noa.playerEntity, false);
          noa.entities.setPosition(noa.playerEntity, i.x, i.y, i.z);
          setTimeout(function () {
            noa.entities.setPhysicsInterpolation(noa.playerEntity, true);
          }, 100);
          return "Teleporting to " + e + " " + JSON.stringify(i);
        }
      }
      return "No such player";
    }
  }, {
    key: "setSpawn",
    value: function () {
      return this.network.setSpawnToCurrentPosition();
    }
  }, {
    key: "teleportTo",
    value: function (e) {
      var t = this.network.getPositionFor(e);
      if (t === null) {
        return e + ": no such player";
      } else {
        this.setPlayerPosition([t.x, t.y, t.z]);
        return "teleported to " + e;
      }
    }
  }]) {
    s(t.prototype, r);
  }
  if (c) {
    s(t, c);
  }
  return e;
}();
var u = exports.a = c;