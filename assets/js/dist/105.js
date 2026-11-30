var n = require("./28.js");
var r = require("./37.js");
module.exports = function (e) {
  var t = String(r(this));
  var i = "";
  var o = n(e);
  if (o < 0 || o == Infinity) {
    throw RangeError("Count can't be negative");
  }
  for (; o > 0; (o >>>= 1) && (t += t)) {
    if (o & 1) {
      i += t;
    }
  }
  return i;
};