var n = require("./0.js");
var r = require("./core-js-_global.js").isFinite;
n(n.S, "Number", {
  isFinite: function (e) {
    return typeof e == "number" && r(e);
  }
});