var n = require("./gl-matrix-vec3.js");
function r(e, t, i, n) {
  var r = n / 2;
  e[0] = t[0] - r;
  e[1] = t[1];
  e[2] = t[2] - r;
  e[3] = t[0] + r;
  e[4] = t[1] + i;
  e[5] = t[2] + r;
}
module.exports = function (e) {
  var t = false;
  return {
    name: "position",
    state: {
      position: null,
      renderPosition: null,
      width: 0,
      height: 0,
      _extents: null,
      _extentsChanged: true
    },
    onAdd: function (e, i) {
      if (i.position) {
        if (!(i.position instanceof Float32Array) && !t) {
          console.warn("Better to set entity positions as instances of \"gl-vec3\"!");
          t = true;
        }
      } else {
        i.position = n.create();
      }
      i.renderPosition = n.create();
      n.copy(i.renderPosition, i.position);
      i._extents = new Float32Array(6);
    },
    onRemove: null,
    system: function (e, t) {
      for (var i = 0; i < t.length; i++) {
        var n = t[i];
        if (n._extentsChanged) {
          r(n._extents, n.position, n.height, n.width);
          n._extentsChanged = false;
        }
      }
    }
  };
};