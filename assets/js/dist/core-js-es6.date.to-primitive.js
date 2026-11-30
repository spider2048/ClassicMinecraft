var n = require("./core-js-_wks.js")("toPrimitive");
var r = Date.prototype;
if (!(n in r)) {
  require("./core-js-_hide.js")(r, n, require("./core-js-_date-to-primitive.js"));
}