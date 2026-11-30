var n = require("./core-js-_has.js");
var r = require("./core-js-_to-iobject.js");
var o = require("./core-js-_array-includes.js")(false);
var a = require("./core-js-_shared-key.js")("IE_PROTO");
module.exports = function (e, t) {
  var i;
  var s = r(e);
  var c = 0;
  var u = [];
  for (i in s) {
    if (i != a && n(s, i)) {
      u.push(i);
    }
  }
  while (t.length > c) {
    if (n(s, i = t[c++])) {
      if (!~o(u, i)) {
        u.push(i);
      }
    }
  }
  return u;
};