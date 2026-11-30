var n = require("./20.js");
var r = require("./48.js");
require("./30.js")("keys", function () {
  return function (e) {
    return r(n(e));
  };
});