var n = require("./create-hash-md5.js");
module.exports = function (e) {
  return new n().update(e).digest();
};