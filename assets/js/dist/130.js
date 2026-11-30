(exports = module.exports = function (e) {
  e = e.toLowerCase();
  var i = exports[e];
  if (!i) {
    throw new Error(e + " is not supported (we accept pull requests)");
  }
  return new i();
}).sha = require("./518.js");
exports.sha1 = require("./519.js");
exports.sha224 = require("./520.js");
exports.sha256 = require("./197.js");
exports.sha384 = require("./521.js");
exports.sha512 = require("./198.js");