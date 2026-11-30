var n = require("./140.js");
var r = require("./core-js-_enum-bug-keys.js").concat("length", "prototype");
exports.f = Object.getOwnPropertyNames || function (e) {
  return n(e, r);
};