var n = require("./gl-matrix-vec3.js");
module.exports = function (e) {
  return {
    name: "followsEntity",
    state: {
      entity: 0,
      offset: null
    },
    onAdd: function (e, r) {
      var o = n.create();
      r.offset = r.offset ? n.copy(o, r.offset) : o;
      t(r);
      i(r);
    },
    onRemove: null,
    system: function (e, i) {
      for (var n = 0; n < i.length; n++) {
        t(i[n]);
      }
    },
    renderSystem: function (e, t) {
      for (var n = 0; n < t.length; n++) {
        i(t[n]);
      }
    }
  };
  function t(t) {
    var i = t.__id;
    var r = e.ents.getPositionData(i);
    var o = e.ents.getPositionData(t.entity);
    if (o) {
      n.add(r.position, o.position, t.offset);
    } else {
      e.ents.removeComponentLater(i, e.ents.names.followsEntity);
    }
  }
  function i(t) {
    var i = t.__id;
    var r = e.ents.getPositionData(i);
    var o = e.ents.getPositionData(t.entity);
    if (o) {
      n.add(r.renderPosition, o.renderPosition, t.offset);
    } else {
      e.ents.removeComponentLater(i, e.ents.names.followsEntity);
    }
  }
};