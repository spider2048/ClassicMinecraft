var n = require("./163.js");
var r = require("./core-js-_validate-collection.js");
require("./83.js")("WeakSet", function (e) {
  return function () {
    return e(this, arguments.length > 0 ? arguments[0] : undefined);
  };
}, {
  add: function (e) {
    return n.def(r(this, "WeakSet"), e, true);
  }
}, n, false, true);