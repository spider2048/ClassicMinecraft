var n = require("./24.js");
var r = require("./29.js").f;
require("./30.js")("getOwnPropertyDescriptor", function () {
  return function (e, t) {
    return r(n(e), t);
  };
});