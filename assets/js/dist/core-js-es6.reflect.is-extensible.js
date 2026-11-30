var n = require("./core-js-_export.js");
var r = require("./core-js-_an-object.js");
var o = Object.isExtensible;
n(n.S, "Reflect", {
  isExtensible: function (e) {
    r(e);
    return !o || o(e);
  }
});