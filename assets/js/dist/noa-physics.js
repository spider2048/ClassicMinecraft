var n = require("./voxel-physics-engine.js");
var r = require("./gl-matrix-vec3.js");
var o = require("./extend-3.0.2.js");
module.exports = function (e, t) {
  return function (e, t) {
    t = o({}, a, t);
    var i = e.world;
    var r = n(t, function (e, t, n) {
      var r = i.getBlockID(e, t, n);
      return r != 5 && r != 6 && r != 8 && r != 15 && r != 16 && i.getBlockSolidity(e, t, n);
    }, function (e, t, n) {
      return i.getBlockFluidity(e, t, n);
    });
    r._originalTick = r.tick;
    r.tick = function (t) {
      this._originalTick(t);
      (function (e) {
        var t = e.ents;
        for (var i = t.getStatesList(t.names.physics), n = s, r = 0; r < i.length; ++r) {
          var o = i[r];
          var a = t.getPositionData(o.__id);
          n[0] = a.width / 2;
          n[1] = 0;
          n[2] = n[0];
          var c = a.position;
          var u = o.body.aabb.base;
          var l = o.body.aabb.max;
          var h = a._extents;
          for (var f = 0; f < 3; f++) {
            c[f] = u[f] + n[f];
            h[f] = u[f];
            h[f + 3] = l[f];
          }
        }
      })(e);
    };
    return r;
  }(e, t);
};
var a = {
  gravity: [0, -10, 0],
  airFriction: 0.999
};
var s = r.create();