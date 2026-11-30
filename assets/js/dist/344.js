var n = require("./162.js");
var r = require("./62.js");
module.exports = require("./83.js")("Map", function (e) {
  return function () {
    return e(this, arguments.length > 0 ? arguments[0] : undefined);
  };
}, {
  get: function (e) {
    var t = n.getEntry(r(this, "Map"), e);
    return t && t.v;
  },
  set: function (e, t) {
    return n.def(r(this, "Map"), e === 0 ? 0 : e, t);
  }
}, n, true);