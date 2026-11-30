var n = require("./buffer-browser.js");
var r = n.Buffer;
function o(e, t) {
  for (var i in e) {
    t[i] = e[i];
  }
}
function a(e, t, i) {
  return r(e, t, i);
}
if (r.from && r.alloc && r.allocUnsafe && r.allocUnsafeSlow) {
  module.exports = n;
} else {
  o(n, exports);
  exports.Buffer = a;
}
o(r, a);
a.from = function (e, t, i) {
  if (typeof e == "number") {
    throw new TypeError("Argument must not be a number");
  }
  return r(e, t, i);
};
a.alloc = function (e, t, i) {
  if (typeof e != "number") {
    throw new TypeError("Argument must be a number");
  }
  var n = r(e);
  if (t !== undefined) {
    if (typeof i == "string") {
      n.fill(t, i);
    } else {
      n.fill(t);
    }
  } else {
    n.fill(0);
  }
  return n;
};
a.allocUnsafe = function (e) {
  if (typeof e != "number") {
    throw new TypeError("Argument must be a number");
  }
  return r(e);
};
a.allocUnsafeSlow = function (e) {
  if (typeof e != "number") {
    throw new TypeError("Argument must be a number");
  }
  return n.SlowBuffer(e);
};