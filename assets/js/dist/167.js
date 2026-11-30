var n = require("./core-js-_object-keys.js");
var r = require("./core-js-_to-iobject.js");
var o = require("./core-js-_object-pie.js").f;
module.exports = function (e) {
  return function (t) {
    var i;
    var a = r(t);
    var s = n(a);
    for (var c = s.length, u = 0, l = []; c > u;) {
      if (o.call(a, i = s[u++])) {
        l.push(e ? [i, a[i]] : a[i]);
      }
    }
    return l;
  };
};