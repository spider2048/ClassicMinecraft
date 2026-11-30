var n = require("./140.js");
var r = require("./99.js").concat("length", "prototype");
exports.f = Object.getOwnPropertyNames || function (e) {
  return n(e, r);
};