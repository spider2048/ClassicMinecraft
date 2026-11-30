var n = require("./12.js");
var r = require("./4.js");
var o = require("./48.js");
module.exports = require("./13.js") ? Object.defineProperties : function (e, t) {
  r(e);
  var i;
  var a = o(t);
  for (var s = a.length, c = 0; s > c;) {
    n.f(e, i = a[c++], t[i]);
  }
  return e;
};