var n = require("./66.js");
var r = {
  [require("./8.js")("toStringTag")]: "z"
};
if (r + "" != "[object z]") {
  require("./19.js")(Object.prototype, "toString", function () {
    return "[object " + n(this) + "]";
  }, true);
}