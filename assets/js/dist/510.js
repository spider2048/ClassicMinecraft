module.exports = function (e, t, n, r) {
  var o = require("./195.js")(e);
  var a = e.entities.add([t, n, r], 0.8, 1.8, o, [0, 1, 0], true, false);
  var s = e.entities.getPhysicsBody(a);
  s.friction = 1;
  s.gravityMultiplier = 2;
  var c = require("./511.js")(e);
  c.state.id = a;
  return c;
};