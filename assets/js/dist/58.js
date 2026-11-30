var n = require("./8.js")("unscopables");
var r = Array.prototype;
if (r[n] == null) {
  require("./23.js")(r, n, {});
}
module.exports = function (e) {
  r[n][e] = true;
};