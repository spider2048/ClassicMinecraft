(exports = module.exports = function (e) {
  e = e.toLowerCase();
  var i = exports[e];
  if (!i) {
    throw new Error(e + " is not supported (we accept pull requests)");
  }
  return new i();
}).sha = require("./sha.js-sha.js");
exports.sha1 = require("./sha.js-sha1.js");
exports.sha224 = require("./sha.js-sha224.js");
exports.sha256 = require("./sha.js-sha256.js");
exports.sha384 = require("./sha.js-sha384.js");
exports.sha512 = require("./sha.js-sha512.js");