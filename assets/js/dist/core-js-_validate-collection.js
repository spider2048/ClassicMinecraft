var n = require("./core-js-_is-object.js");
module.exports = function (e, t) {
  if (!n(e) || e._t !== t) {
    throw TypeError("Incompatible receiver, " + t + " required!");
  }
  return e;
};