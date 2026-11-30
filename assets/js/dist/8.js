var n = require("./96.js")("wks");
var r = require("./46.js");
var o = require("./5.js").Symbol;
var a = typeof o == "function";
(module.exports = function (e) {
  return n[e] ||= a && o[e] || (a ? o : r)("Symbol." + e);
}).store = n;