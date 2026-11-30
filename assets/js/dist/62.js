var n = require("./6.js");
module.exports = function (e, t) {
  if (!n(e) || e._t !== t) {
    throw TypeError("Incompatible receiver, " + t + " required!");
  }
  return e;
};