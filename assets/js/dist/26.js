var n = require("./3.js");
module.exports = function (e, t) {
  return !!e && n(function () {
    if (t) {
      e.call(null, function () {}, 1);
    } else {
      e.call(null);
    }
  });
};