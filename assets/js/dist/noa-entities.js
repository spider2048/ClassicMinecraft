var n = require("./extend-3.0.2.js");
var r = require("./aabb-3d.js");
var o = require("./gl-matrix-vec3.js");
var a = require("./ent-comp.js");
module.exports = function (e, t) {
  return new c(e, t);
};
var s = {
  shadowDistance: 10
};
function c(e, t) {
  a.call(this);
  this.noa = e;
  t = n(s, t);
  this.names = {};
  var r = t.shadowDistance;
  this.names.position = this.createComponent(require("./noa-component-position.js")(e));
  this.names.physics = this.createComponent(require("./noa-component-physics.js")(e));
  this.names.followsEntity = this.createComponent(require("./noa-component-follows-entity.js")(e));
  this.names.mesh = this.createComponent(require("./noa-component-mesh.js")(e));
  this.names.shadow = this.createComponent(require("./noa-component-shadow.js")(e, r));
  this.names.collideTerrain = this.createComponent(require("./noa-component-collide-terrain.js")(e));
  this.names.collideEntities = this.createComponent(require("./noa-component-collide-entities.js")(e));
  this.names.every = this.createComponent(require("./noa-component-every.js")(e));
  this.names.smoothCamera = this.createComponent(require("./noa-component-smooth-camera.js")(e));
  this.names.movement = this.createComponent(require("./noa-component-movement.js")(e));
  this.names.receivesInputs = this.createComponent(require("./noa-component-receives-inputs.js")(e));
  this.names.fadeOnZoom = this.createComponent(require("./noa-component-fade-on-zoom.js")(e));
  this.isPlayer = function (t) {
    return t === e.playerEntity;
  };
  this.hasPhysics = this.getComponentAccessor(this.names.physics);
  this.cameraSmoothed = this.getComponentAccessor(this.names.smoothCamera);
  this.hasMesh = this.getComponentAccessor(this.names.mesh);
  this.hasPosition = this.getComponentAccessor(this.names.position);
  var c = this.getStateAccessor(this.names.position);
  this.getPositionData = c;
  this.getPosition = function (e) {
    return c(e).position;
  };
  this.setPosition = function (e, t, i, n) {
    var r = this.getPositionData(e);
    o.set(r.position, t, i, n);
    r._extentsChanged = true;
    if (this.hasPhysics(e)) {
      l(this.getPhysicsBody(e).aabb, r);
    }
  };
  var u = this.getStateAccessor(this.names.physics);
  this.getPhysicsBody = function (e) {
    return u(e).body;
  };
  this.getPhysicsInterpolation = function (e) {
    return u(e).interpolatePosition;
  };
  this.setPhysicsInterpolation = function (e, t) {
    u(e).interpolatePosition = t;
  };
  this.getMeshData = this.getStateAccessor(this.names.mesh);
  this.getMovement = this.getStateAccessor(this.names.movement);
  this.getCollideTerrain = this.getStateAccessor(this.names.collideTerrain);
  this.getCollideEntities = this.getStateAccessor(this.names.collideEntities);
  var h = this;
  e.on("tick", function (e) {});
  e.on("beforeRender", function (e) {
    h.render(e);
  });
  this.createEntity();
}
c.prototype = Object.create(a.prototype);
c.prototype.constructor = c;
c.prototype.addComponentAgain = function (e, t, i) {
  if (this.hasComponent(e, t)) {
    this.removeComponent(e, t);
  }
  this.addComponent(e, t, i);
};
c.prototype.isTerrainBlocked = function (e, t, i) {
  var n = u;
  n.setPosition([e + 0.001, t + 0.001, i + 0.001]);
  return this.getEntitiesInAABB(n, this.names.collideTerrain).length > 0;
};
var u = new r([0, 0, 0], [0.998, 0.998, 0.998]);
function l(e, t) {
  var i = t.width;
  var n = t.position;
  var r = i / 2;
  o.set(e.base, n[0] - r, n[1], n[2] - r);
  o.set(e.vec, i, t.height, i);
  o.add(e.max, e.base, e.vec);
}
c.prototype.setEntitySize = function (e, t, i, n) {
  if (!this.hasPosition(e)) {
    throw "Set size of entity without a position component";
  }
  var r = this.getPositionData(e);
  r.width = (t + n) / 2;
  r.height = i;
  r._extentsChanged = true;
  if (this.hasPhysics(e)) {
    l(this.getPhysicsBody(e).aabb, r);
  }
};
c.prototype.getEntitiesInAABB = function (e, t) {
  var i = [];
  var n = this;
  for (var r = t ? n.getStatesList(t).map(function (e) {
      return n.getPositionData(e.__id);
    }) : r = n.getStatesList(this.names.position), o = h, a = 0; a < r.length; a++) {
    l(o, r[a]);
    if (e.intersects(o)) {
      i.push(r[a].__id);
    }
  }
  return i;
};
var h = new r([], []);
c.prototype.add = function (e, t, i, n, r, a, s) {
  var c = this;
  var u = this.createEntity();
  var l = o.create();
  o.copy(l, e);
  this.addComponent(u, this.names.position, {
    position: l,
    width: t,
    height: i
  });
  if (a) {
    this.addComponent(u, this.names.physics);
    var h = this.getPhysicsBody(u);
    var f = this.names.smoothCamera;
    h.onStep = function () {
      c.addComponentAgain(u, f);
    };
  }
  if (n) {
    r ||= o.create();
    this.addComponent(u, this.names.mesh, {
      mesh: n,
      offset: r
    });
  }
  if (s) {
    this.addComponent(u, this.names.shadow, {
      size: t
    });
  }
  return u;
};