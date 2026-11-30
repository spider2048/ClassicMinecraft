var n = require("./core-js-_shared.js")("wks");
var r = require("./core-js-_uid.js");
var o = require("./core-js-_global.js").Symbol;
var a = typeof o == "function";
(module.exports = function (e) {
  return n[e] ||= a && o[e] || (a ? o : r)("Symbol." + e);
}).store = n;