var n = require("./core-js-_has.js");
var r = require("./core-js-_to-object.js");
var o = require("./core-js-_shared-key.js")("IE_PROTO");
var a = Object.prototype;
module.exports = Object.getPrototypeOf || function (e) {
  e = r(e);
  if (n(e, o)) {
    return e[o];
  } else if (typeof e.constructor == "function" && e instanceof e.constructor) {
    return e.constructor.prototype;
  } else if (e instanceof Object) {
    return a;
  } else {
    return null;
  }
};