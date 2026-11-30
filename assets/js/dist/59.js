var n = require("./core-js-_global.js");
var r = require("./core-js-_object-dp.js");
var o = require("./core-js-_descriptors.js");
var a = require("./core-js-_wks.js")("species");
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