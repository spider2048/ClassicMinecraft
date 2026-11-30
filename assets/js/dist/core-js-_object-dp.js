var n = require("./core-js-_an-object.js");
var r = require("./core-js-_ie8-dom-define.js");
var o = require("./core-js-_to-primitive.js");
var a = Object.defineProperty;
exports.f = require("./core-js-_descriptors.js") ? Object.defineProperty : function (e, t, i) {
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