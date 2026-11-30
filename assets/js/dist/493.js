function n(e, t, i, n) {
  if (n.hasMesh(t)) {
    if (e._showing && i < e.cutoff || !e._showing && i > e.cutoff) {
      n.getMeshData(t).mesh.visibility = e._showing = i > e.cutoff;
    }
  }
}
module.exports = function (e) {
  return {
    name: "fadeOnZoom",
    state: {
      cutoff: 1.5,
      _showing: true
    },
    onAdd: null,
    onRemove: null,
    system: function (t, i) {
      var r = e.rendering._currentZoom;
      var o = e.entities;
      for (var a = 0; a < i.length; a++) {
        var s = i[a];
        n(s, s.__id, r, o);
      }
    }
  };
};