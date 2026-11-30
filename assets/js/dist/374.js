var n = require("./core-js-_export.js");
var r = require("./core-js-_array-includes.js")(true);
n(n.P, "Array", {
  includes: function (e) {
    return r(this, e, arguments.length > 1 ? arguments[1] : undefined);
  }
});
require("./core-js-_add-to-unscopables.js")("includes");