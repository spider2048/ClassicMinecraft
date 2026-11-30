var n = require("./core-js-_to-object.js");
var r = require("./core-js-_to-absolute-index.js");
var o = require("./core-js-_to-length.js");
module.exports = [].copyWithin || function (e, t) {
  var i = n(this);
  var a = o(i.length);
  var s = r(e, a);
  var c = r(t, a);
  var u = arguments.length > 2 ? arguments[2] : undefined;
  var l = Math.min((u === undefined ? a : r(u, a)) - c, a - s);
  var h = 1;
  for (c < s && s < c + l && (h = -1, c += l - 1, s += l - 1); l-- > 0;) {
    if (c in i) {
      i[s] = i[c];
    } else {
      delete i[s];
    }
    s += h;
    c += h;
  }
  return i;
};