var n = require("./22.js");
var r = require("./20.js");
var o = require("./98.js")("IE_PROTO");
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