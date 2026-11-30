var n = require("./core-js-_export.js");
var r = require("./core-js-_core.js");
var o = require("./core-js-_global.js");
var a = require("./core-js-_species-constructor.js");
var s = require("./core-js-_promise-resolve.js");
n(n.P + n.R, "Promise", {
  finally: function (e) {
    var t = a(this, r.Promise || o.Promise);
    var i = typeof e == "function";
    return this.then(i ? function (i) {
      return s(t, e()).then(function () {
        return i;
      });
    } : e, i ? function (i) {
      return s(t, e()).then(function () {
        throw i;
      });
    } : e);
  }
});