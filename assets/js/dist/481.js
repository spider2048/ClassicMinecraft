module.exports = function (e) {
  return {
    name: "collideTerrain",
    state: {
      callback: null
    },
    onAdd: function (t, i) {
      var n = e.entities;
      if (n.hasPhysics(t)) {
        n.getPhysicsBody(t).onCollide = function (i) {
          var n = e.ents.getCollideTerrain(t).callback;
          if (n) {
            n(i, t);
          }
        };
      }
    },
    onRemove: function (t, i) {
      var n = e.entities;
      if (n.hasPhysics(t)) {
        n.getPhysicsBody(t).onCollide = null;
      }
    },
    system: null
  };
};