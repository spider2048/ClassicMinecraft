exports.publicEncrypt = require("./public-encrypt-public.js");
exports.privateDecrypt = require("./public-encrypt-private.js");
exports.privateEncrypt = function (e, i) {
  return exports.publicEncrypt(e, i, true);
};
exports.publicDecrypt = function (e, i) {
  return exports.privateDecrypt(e, i, true);
};