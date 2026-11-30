var n = require("./6.js");
var r = require("./52.js");
var o = require("./8.js")("hasInstance");
var a = Function.prototype;
if (!(o in a)) {
  require("./12.js").f(a, o, {
    value: function (e) {
      if (typeof this != "function" || !n(e)) {
        return false;
      }
      if (!n(this.prototype)) {
        return e instanceof this;
      }
      while (e = r(e)) {
        if (this.prototype === e) {
          return true;
        }
      }
      return false;
    }
  });
}