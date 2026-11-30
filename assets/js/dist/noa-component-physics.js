var n = require("./gl-matrix-vec3.js");
require("./aabb-3d.js");
module.exports = function (e) {
  var t = n.create();
  return {
    name: "physics",
    state: {
      body: null,
      interpolatePosition: true
    },
    onAdd: function (t, i) {
      i.body = e.physics.addBody();
      var n = e.ents.getPositionData(i.__id);
      e.ents.setEntitySize(i.__id, n.width, n.height, n.width);
    },
    onRemove: function (t, i) {
      e.physics.removeBody(i.body);
    },
    system: null,
    renderSystem: function (i, r) {
      var o = -(e._tickRate - i) / 1000;
      var a = t;
      for (var s = 0; s < r.length; ++s) {
        var c = r[s];
        var u = c.__id;
        var l = e.ents.getPositionData(u);
        n.scaleAndAdd(a, l.position, c.body.velocity, o);
        if (c.interpolatePosition && !c.body.autoStep) {
          n.lerp(a, l.renderPosition, a, 0.5);
        }
        if (e.ents.cameraSmoothed(u) && c.body.autoStep) {
          n.lerp(a, l.renderPosition, a, 0.33);
        }
        n.copy(l.renderPosition, a);
      }
    }
  };
};