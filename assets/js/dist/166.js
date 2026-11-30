var n = require("./core-js-_to-length.js");
var r = require("./core-js-_string-repeat.js");
var o = require("./core-js-_defined.js");
module.exports = function (e, t, i, a) {
  var s = String(o(e));
  var c = s.length;
  var u = i === undefined ? " " : String(i);
  var l = n(t);
  if (l <= c || u == "") {
    return s;
  }
  var h = l - c;
  var f = r.call(u, Math.ceil(h / u.length));
  if (f.length > h) {
    f = f.slice(0, h);
  }
  if (a) {
    return f + s;
  } else {
    return s + f;
  }
};