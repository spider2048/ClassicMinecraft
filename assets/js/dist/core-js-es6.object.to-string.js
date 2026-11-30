var n = require("./core-js-_classof.js");
var r = {
  [require("./core-js-_wks.js")("toStringTag")]: "z"
};
if (r + "" != "[object z]") {
  require("./core-js-_redefine.js")(Object.prototype, "toString", function () {
    return "[object " + n(this) + "]";
  }, true);
}