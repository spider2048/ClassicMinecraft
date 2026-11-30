var n;
var r = require("./5.js");
for (var o = require("./23.js"), a = require("./46.js"), s = a("typed_array"), c = a("view"), u = !!r.ArrayBuffer && !!r.DataView, l = u, h = 0, f = "Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array".split(","); h < 9;) {
  if (n = r[f[h++]]) {
    o(n.prototype, s, true);
    o(n.prototype, c, true);
  } else {
    l = false;
  }
}
module.exports = {
  ABV: u,
  CONSTR: l,
  TYPED: s,
  VIEW: c
};