var n = require("./core-js-_global.js").parseInt;
var r = require("./core-js-_string-trim.js").trim;
var o = require("./core-js-_string-ws.js");
var a = /^[-+]?0[xX]/;
module.exports = n(o + "08") !== 8 || n(o + "0x16") !== 22 ? function (e, t) {
  var i = r(String(e), 3);
  return n(i, t >>> 0 || (a.test(i) ? 16 : 10));
} : n;