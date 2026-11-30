exports.publicEncrypt = require("./587.js");
exports.privateDecrypt = require("./588.js");
exports.privateEncrypt = function (e, i) {
  return exports.publicEncrypt(e, i, true);
};
exports.publicDecrypt = function (e, i) {
  return exports.privateDecrypt(e, i, true);
};