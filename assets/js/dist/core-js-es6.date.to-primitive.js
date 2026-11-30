var n = require("./8.js")("toPrimitive");
var r = Date.prototype;
if (!(n in r)) {
  require("./core-js-_hide.js")(r, n, require("./313.js"));
}