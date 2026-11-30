var n = require("./core-js-_export.js");
var r = Math.exp;
n(n.S, "Math", {
  cosh: function (e) {
    return (r(e = +e) + r(-e)) / 2;
  }
});