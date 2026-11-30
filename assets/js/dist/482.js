var n = require("./box-intersect.js");
module.exports = function (e) {
  return {
    name: "collideEntities",
    state: {
      collideBits: 1,
      collideMask: 1,
      callback: null
    },
    onAdd: null,
    onRemove: null,
    system: function (t, i) {
      var r = e.ents;
      var o = [];
      for (var a = 0; a < i.length; a++) {
        var s = i[a].__id;
        var c = r.getPositionData(s);
        o[a] = c._extents;
      }
      n(o, function (e, t) {
        var n = i[e];
        var r = i[t];
        if (n.collideMask & r.collideBits && n.callback) {
          n.callback(r.__id);
        }
        if (r.collideMask & n.collideBits && r.callback) {
          r.callback(n.__id);
        }
      });
    }
  };
};