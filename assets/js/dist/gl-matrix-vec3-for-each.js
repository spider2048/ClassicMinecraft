module.exports = function (e, t, i, r, o, a) {
  var s;
  var c;
  t ||= 3;
  i ||= 0;
  c = r ? Math.min(r * t + i, e.length) : e.length;
  for (s = i; s < c; s += t) {
    n[0] = e[s];
    n[1] = e[s + 1];
    n[2] = e[s + 2];
    o(n, n, a);
    e[s] = n[0];
    e[s + 1] = n[1];
    e[s + 2] = n[2];
  }
  return e;
};
var n = require("./gl-matrix-vec3-create.js")();