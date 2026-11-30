var n = require("./core-js-_to-object.js");
var r = require("./core-js-_to-absolute-index.js");
var o = require("./core-js-_to-length.js");
module.exports = function (e) {
  var t = n(this);
  var i = o(t.length);
  var a = arguments.length;
  for (var s = r(a > 1 ? arguments[1] : undefined, i), c = a > 2 ? arguments[2] : undefined, u = c === undefined ? i : r(c, i); u > s;) {
    t[s++] = e;
  }
  return t;
};