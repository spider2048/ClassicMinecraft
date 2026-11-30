var n = require("./0.js");
var r = require("./106.js");
n(n.S, "Math", {
  cbrt: function (e) {
    return r(e = +e) * Math.pow(Math.abs(e), 1 / 3);
  }
});