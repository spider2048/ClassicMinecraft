var n = exports;
n._reverse = function (e) {
  var t = {};
  Object.keys(e).forEach(function (i) {
    if ((i | 0) == i) {
      i |= 0;
    }
    var n = e[i];
    t[n] = i;
  });
  return t;
};
n.der = require("./asn1-tags.js");