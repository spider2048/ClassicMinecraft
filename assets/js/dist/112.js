var n = require("./core-js-_wks.js")("match");
module.exports = function (e) {
  var t = /./;
  try {
    "/./"[e](t);
  } catch (i) {
    try {
      t[n] = false;
      return !"/./"[e](t);
    } catch (e) {}
  }
  return true;
};