var n = require("./core-js-_redefine.js");
module.exports = function (e, t, i) {
  for (var r in t) {
    n(e, r, t[r], i);
  }
  return e;
};