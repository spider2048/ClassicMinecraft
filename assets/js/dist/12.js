var n = require("./4.js");
var r = require("./138.js");
var o = require("./39.js");
var a = Object.defineProperty;
exports.f = require("./13.js") ? Object.defineProperty : function (e, t, i) {
  n(e);
  t = o(t, true);
  n(i);
  if (r) {
    try {
      return a(e, t, i);
    } catch (e) {}
  }
  if ("get" in i || "set" in i) {
    throw TypeError("Accessors not supported!");
  }
  if ("value" in i) {
    e[t] = i.value;
  }
  return e;
};