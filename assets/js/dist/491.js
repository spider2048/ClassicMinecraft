var n = require("./gl-matrix-vec3.js");
module.exports = function (e) {
  return {
    name: "movement",
    state: {
      heading: 0,
      running: false,
      jumping: false,
      maxSpeed: 6,
      moveForce: 30,
      responsiveness: 15,
      runningFriction: 0,
      standingFriction: 50,
      airMoveMult: 0.5,
      jumpImpulse: 11,
      jumpForce: 6.5,
      jumpTime: 500,
      airJumps: 1,
      _jumpCount: 0,
      _isJumping: 0,
      _currjumptime: 0
    },
    onAdd: null,
    onRemove: null,
    system: function (t, i) {
      var n = e.entities;
      for (var r = 0; r < i.length; r++) {
        var o = i[r];
        s(t, o, n.getPhysicsBody(o.__id));
      }
    }
  };
};
var r = n.create();
var o = n.create();
var a = n.create();
function s(e, t, i) {
  var s = noa.world.getBlockID(Math.floor(i.aabb.base[0]), Math.floor(i.aabb.base[1]), Math.floor(i.aabb.base[2]));
  var c = noa.world.getBlockID(Math.floor(i.aabb.base[0]), Math.floor(i.aabb.base[1] + 0.5), Math.floor(i.aabb.base[2]));
  var u = false;
  var l = false;
  if (s == 7 || s == 41 || c == 7 || c == 41) {
    u = true;
  }
  if (s == 17) {
    l = true;
  }
  i.autoStep = false;
  if ((u || l) && c == 0) {
    i.autoStep = true;
  }
  i.gravityMultiplier = 4.2;
  if (u) {
    i.gravityMultiplier = 2.1;
  }
  if (l) {
    i.gravityMultiplier = 1.05;
  }
  var h = i.atRestY() < 0;
  var f = h || t._jumpCount < t.airJumps;
  if (h) {
    t._isJumping = false;
    t._jumpCount = 0;
  }
  if (!t.jumping || u || l) {
    t._isJumping = false;
  } else if (t._isJumping) {
    if (t._currjumptime > 0) {
      var d = t.jumpForce;
      if (t._currjumptime < e) {
        d *= t._currjumptime / e;
      }
      i.applyForce([0, d, 0]);
      t._currjumptime -= e;
    }
  } else if (f) {
    t._isJumping = true;
    if (!h) {
      t._jumpCount++;
    }
    t._currjumptime = t.jumpTime;
    i.applyImpulse([0, t.jumpImpulse, 0]);
    if (!h && i.velocity[1] < 0) {
      i.velocity[1] = 0;
    }
  }
  if (t.jumpWasPressed && u) {
    i.applyForce([0, t.maxSpeed * 3, 0]);
  }
  if (t.jumpWasPressed && l) {
    i.applyForce([0, t.maxSpeed * 1.5, 0]);
  }
  var p = r;
  var m = o;
  if (t.running) {
    var g = t.maxSpeed;
    if (u) {
      g *= 0.5;
    }
    if (l) {
      g *= 0.25;
    }
    n.set(p, 0, 0, g);
    n.rotateY(p, p, a, t.heading);
    n.subtract(m, p, i.velocity);
    m[1] = 0;
    var _ = n.length(m);
    n.normalize(m, m);
    if (_ > 0) {
      var v = t.moveForce;
      if (!h) {
        v *= t.airMoveMult;
      }
      var y = t.responsiveness * _;
      if (v > y) {
        v = y;
      }
      n.scale(m, m, v);
      i.applyForce(m);
    }
    i.friction = t.runningFriction;
  } else {
    i.friction = t.standingFriction;
  }
  var b = i.getPosition();
  if (b[0] <= 0.2) {
    i.setPosition([0.2, b[1], b[2]]);
    i.velocity[0] = 0;
  }
  if (b[0] >= noa.worldSize - 1 - 0.8) {
    i.setPosition([noa.worldSize - 1 - 0.8, b[1], b[2]]);
    i.velocity[0] = 0;
  }
  if ((b = i.getPosition())[2] <= 0.2) {
    i.setPosition([b[0], b[1], 0.2]);
    i.velocity[2] = 0;
  }
  if (b[2] >= noa.worldSize - 1 - 0.8) {
    i.setPosition([b[0], b[1], noa.worldSize - 1 - 0.8]);
    i.velocity[2] = 0;
  }
  if (b[1] <= 0) {
    i.setPosition([b[0], 0, b[2]]);
    i.velocity[1] = 0;
  }
}