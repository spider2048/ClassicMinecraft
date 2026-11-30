var n = require("./buffer-xor.js");
exports.encrypt = function (e, t) {
  var i = n(t, e._prev);
  e._prev = e._cipher.encryptBlock(i);
  return e._prev;
};
exports.decrypt = function (e, t) {
  var i = e._prev;
  e._prev = t;
  var r = e._cipher.decryptBlock(t);
  return n(r, i);
};