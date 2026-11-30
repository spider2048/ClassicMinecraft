require("./aabb-3d.js");
var n = require("./gl-matrix-vec3.js");
var r = require("./extend-3.0.2.js");
var o = require("./ndarray.js");
var a = require("./events.js").EventEmitter;
var s = require("./noa-container.js");
var c = require("./noa-rendering.js");
var u = require("./noa-world.js");
var l = require("./noa-inputs.js");
var h = require("./noa-physics.js");
var f = require("./noa-camera.js");
var d = require("./noa-registry.js");
var p = require("./noa-entities.js");
var m = require("./fast-voxel-raycast.js");
module.exports = _;
var g = {
  playerHeight: 1.8,
  playerWidth: 0.6,
  playerStart: [0, 10, 0],
  playerAutoStep: false,
  tickRate: 30,
  blockTestDistance: 10,
  stickyPointerLock: true,
  dragCameraOutsidePointerLock: true,
  skipDefaultHighlighting: false
};
function _(e) {
  if (!(this instanceof _)) {
    return new _(e);
  }
  e = r(g, e);
  this._tickRate = e.tickRate;
  this._paused = false;
  this._dragOutsideLock = e.dragCameraOutsidePointerLock;
  var t = this;
  this.settings = e.settings || {};
  this.addMode = false;
  this.container = s(this, e);
  this.inputs = l(this, e, this.container.element);
  this.registry = d(this, e);
  this.world = u(this, e);
  this.rendering = c(this, e, this.container.canvas);
  this.entities = p(this, e);
  this.ents = this.entities;
  this.physics = h(this, e);
  this.cameraControls = f(this, e);
  var i = this.ents;
  this.playerEntity = i.add(e.playerStart, e.playerWidth, e.playerHeight, null, null, true, true);
  i.addComponent(this.playerEntity, i.names.collideTerrain);
  i.addComponent(this.playerEntity, i.names.collideEntities);
  var a = i.getPhysicsBody(this.playerEntity);
  a.gravityMultiplier = 4;
  a.autoStep = e.playerAutoStep;
  this.playerBody = a;
  i.addComponent(this.playerEntity, i.names.receivesInputs);
  i.addComponent(this.playerEntity, i.names.fadeOnZoom);
  i.addComponent(this.playerEntity, i.names.movement, {
    airJumps: 0
  });
  this.playerEyeOffset = e.playerHeight * 0.9;
  this.blockTestDistance = e.blockTestDistance || 10;
  var v = this.world;
  function y(e, t, i) {
    return v.getBlockID(e, t, i);
  }
  function b(e, t, i) {
    return v.getBlockSolidity(e, t, i);
  }
  this._traceWorldRay = function (e, t, i, n, r) {
    return m(y, e, t, i, n, r);
  };
  this._traceWorldRayCollision = function (e, t, i, n, r) {
    return m(b, e, t, i, n, r);
  };
  this.targetedBlock = null;
  if (!e.skipDefaultHighlighting) {
    this.defaultBlockHighlightFunction = function (e) {
      if (e) {
        t.rendering.highlightBlockFace(true, e.position, e.normal, t.addMode);
      } else {
        t.rendering.highlightBlockFace(false);
      }
    };
    this.on("targetBlockChanged", this.defaultBlockHighlightFunction);
  }
  this.rendering.initScene();
  window.noa = this;
  window.ndarray = o;
  window.vec3 = n;
}
_.prototype = Object.create(a.prototype);
_.prototype.tick = function () {
  if (!this._paused) {
    A("start");
    var e = this._tickRate;
    this.world.tick(e);
    A("world");
    if (this.world.playerChunkLoaded) {
      this.physics.tick(e);
      A("physics");
      this.rendering.tick(e);
      A("rendering");
      (function (e) {
        var t = "";
        var i = e.pick(null, null, null, true);
        if (i) {
          var n = E;
          for (var r = 0; r < 3; r++) {
            var o = i.normal[r] | 0;
            var a = Math.floor(i.position[r]);
            n.position[r] = a;
            n.normal[r] = o;
            n.adjacent[r] = a + o;
            t += "|" + a + "|" + o;
          }
          n.blockID = e.world.getBlockID(n.position[0], n.position[1], n.position[2]);
          t += "|" + i.blockID;
          e.targetedBlock = n;
          if (n.position[0] < 0 || n.position[0] >= e.worldSize - 1 || n.position[2] < 0 || n.position[2] >= e.worldSize - 1) {
            e.targetedBlock = null;
          }
          if (n.blockID == 10 && !e.addMode) {
            e.targetedBlock = null;
          }
        } else {
          e.targetedBlock = null;
        }
        if (t != T) {
          e.emit("targetBlockChanged", e.targetedBlock);
          T = t;
        }
      })(this);
      A("targets");
      this.emit("tick", e);
      A("tick content");
      A("end");
      this.entities.tick();
    } else {
      this.rendering.tick(e);
    }
  }
};
_.prototype.render = function (e) {
  if (!this._paused) {
    x("start");
    var t = e * this._tickRate;
    if (this.container.hasPointerLock || !this.container.supportsPointerLock || this._dragOutsideLock && this.inputs.state.fire) {
      this.cameraControls.updateForRender();
    }
    this.emit("beforeRender", t);
    x("before render");
    this.rendering.render(t);
    x("render");
    this.emit("afterRender", t);
    x("after render");
    x("end");
  }
};
_.prototype.setPaused = function (e) {
  this._paused = !!e;
  if (!e) {
    this.inputs.state.dx = this.inputs.state.dy = 0;
  }
};
_.prototype.getBlock = function (e, t, i) {
  if (e.length) {
    return this.world.getBlockID(e[0], e[1], e[2]);
  } else {
    return this.world.getBlockID(e, t, i);
  }
};
_.prototype.setBlock = function (e, t, i, n) {
  if (t.length) {
    return this.world.setBlockID(e, t[0], t[1], t[2]);
  } else {
    return this.world.setBlockID(e, t, i, n);
  }
};
_.prototype.addBlock = function (e, t, i, n) {
  if (t.length) {
    return (!this.entities.isTerrainBlocked(t[0], t[1], t[2]) || e == 7 || e == 17 || !i) && (this.world.setBlockID(e, t[0], t[1], t[2]), true);
  } else {
    return (!this.entities.isTerrainBlocked(t, i, n) || e == 7 || e == 17) && (this.world.setBlockID(e, t, i, n), true);
  }
};
_.prototype.getPlayerPosition = function () {
  return this.entities.getPosition(this.playerEntity);
};
_.prototype.getPlayerMesh = function () {
  return this.entities.getMeshData(this.playerEntity).mesh;
};
_.prototype.setPlayerEyeOffset = function (e) {
  this.playerEyeOffset = e;
  this.ents.getState(this.rendering.cameraTarget, this.ents.names.followsEntity).offset[1] = e;
};
_.prototype.getPlayerEyePosition = function () {
  var e = this.entities.getPosition(this.playerEntity);
  n.copy(v, e);
  v[1] += this.playerEyeOffset;
  return v;
};
var v = n.create();
_.prototype.getCameraVector = function () {
  var e = this.rendering.getCameraVector();
  n.set(y, e.x, e.y, e.z);
  return y;
};
var y = n.create();
_.prototype.pick = function (e, t, i, n) {
  if (i === 0) {
    return null;
  }
  e = e || this.getPlayerEyePosition();
  t = t || this.getCameraVector();
  i = i || this.blockTestDistance;
  var r = b.position;
  var o = b.normal;
  if (!(n ? this._traceWorldRayCollision(e, t, i, r, o) : this._traceWorldRay(e, t, i, r, o))) {
    return null;
  }
  for (var a = 0; a < 3; a++) {
    r[a] -= o[a] * 0.01;
  }
  return b;
};
var b = {
  position: n.create(),
  normal: n.create()
};
var E = {
  blockID: 0,
  position: [],
  normal: [],
  adjacent: []
};
var T = "";
_.prototype.resetTargetBlock = function () {
  T = "";
};
function A(e) {}
function x(e) {}