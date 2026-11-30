var n = require("./gl-matrix-vec3.js");
module.exports = function (e) {
  return {
    name: "mesh",
    state: {
      mesh: null,
      offset: null
    },
    onAdd: function (t, i) {
      if (!i.mesh) {
        throw new Error("Mesh component added without a mesh - probably a bug!");
      }
      e.rendering.addDynamicMesh(i.mesh);
      i.offset ||= new n.create();
      var r = e.ents.getPosition(t);
      var o = i.mesh.position;
      o.x = r[0] + i.offset[0];
      o.y = r[1] + i.offset[1];
      o.z = r[2] + i.offset[2];
    },
    onRemove: function (e, t) {
      t.mesh.dispose();
    },
    system: null,
    renderSystem: function (t, i) {
      for (var n = 0; n < i.length; ++n) {
        var r = i[n];
        var o = r.__id;
        var a = e.ents.getPositionData(o).renderPosition;
        var s = a[0] + r.offset[0];
        var c = a[1] + r.offset[1];
        var u = a[2] + r.offset[2];
        r.mesh.position.copyFromFloats(s, c, u);
      }
    }
  };
};