var n = require("./20.js");
var r = require("./52.js");
require("./30.js")("getPrototypeOf", function () {
  return function (e) {
    return r(n(e));
  };
});