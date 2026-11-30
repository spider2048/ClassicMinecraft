var n = require("./core-js-_export.js");
var r = require("./core-js-_object-gopd.js").f;
var o = require("./core-js-_an-object.js");
n(n.S, "Reflect", {
  deleteProperty: function (e, t) {
    var i = r(o(e), t);
    return (!i || !!i.configurable) && delete e[t];
  }
});