var n = require("./core-js-_is-object.js");
var r = require("./core-js-_object-gpo.js");
var o = require("./core-js-_wks.js")("hasInstance");
var a = Function.prototype;
if (!(o in a)) {
  require("./core-js-_object-dp.js").f(a, o, {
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