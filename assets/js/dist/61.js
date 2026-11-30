var n = require("./19.js");
module.exports = function (e, t, i) {
  for (var r in t) {
    n(e, r, t[r], i);
  }
  return e;
};