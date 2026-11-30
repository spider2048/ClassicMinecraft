var n = require("./5.js");
var r = require("./12.js");
var o = require("./13.js");
var a = require("./8.js")("species");
module.exports = function (e) {
  var t = n[e];
  if (o && t && !t[a]) {
    r.f(t, a, {
      configurable: true,
      get: function () {
        return this;
      }
    });
  }
};