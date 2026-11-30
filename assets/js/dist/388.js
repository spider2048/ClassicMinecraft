var n = require("./0.js");
var r = require("./14.js");
var o = require("./5.js");
var a = require("./67.js");
var s = require("./161.js");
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