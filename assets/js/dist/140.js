var n = require("./22.js");
var r = require("./24.js");
var o = require("./74.js")(false);
var a = require("./98.js")("IE_PROTO");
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