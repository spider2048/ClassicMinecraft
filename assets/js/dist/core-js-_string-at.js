var n = require("./core-js-_to-integer.js");
var r = require("./core-js-_defined.js");
module.exports = function (e) {
  return function (t, i) {
    var o;
    var a;
    var s = String(r(t));
    var c = n(i);
    var u = s.length;
    if (c < 0 || c >= u) {
      if (e) {
        return "";
      } else {
        return undefined;
      }
    } else if ((o = s.charCodeAt(c)) < 55296 || o > 56319 || c + 1 === u || (a = s.charCodeAt(c + 1)) < 56320 || a > 57343) {
      if (e) {
        return s.charAt(c);
      } else {
        return o;
      }
    } else if (e) {
      return s.slice(c, c + 2);
    } else {
      return a - 56320 + (o - 55296 << 10) + 65536;
    }
  };
};