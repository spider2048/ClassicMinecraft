var n = require("./core-js-_collection-weak.js");
var r = require("./core-js-_validate-collection.js");
require("./core-js-_collection.js")("WeakSet", function (e) {
  return function () {
    return e(this, arguments.length > 0 ? arguments[0] : undefined);
  };
}, {
  add: function (e) {
    return n.def(r(this, "WeakSet"), e, true);
  }
}, n, false, true);