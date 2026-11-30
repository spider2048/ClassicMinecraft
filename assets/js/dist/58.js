var n = require("./core-js-_wks.js")("unscopables");
var r = Array.prototype;
if (r[n] == null) {
  require("./core-js-_hide.js")(r, n, {});
}
module.exports = function (e) {
  r[n][e] = true;
};