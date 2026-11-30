var n = require("./core-js-_collection-strong.js");
var r = require("./core-js-_validate-collection.js");
module.exports = require("./core-js-_collection.js")("Set", function (e) {
  return function () {
    return e(this, arguments.length > 0 ? arguments[0] : undefined);
  };
}, {
  add: function (e) {
    return n.def(r(this, "Set"), e = e === 0 ? 0 : e, e);
  }
}, n);