var n = require("./0.js");
var r = require("./4.js");
var o = Object.isExtensible;
n(n.S, "Reflect", {
  isExtensible: function (e) {
    r(e);
    return !o || o(e);
  }
});