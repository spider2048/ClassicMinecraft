var n = require("./core-js-_export.js");
var r = require("./core-js-_to-object.js");
var o = require("./core-js-_to-primitive.js");
n(n.P + n.F * require("./core-js-_fails.js")(function () {
  return new Date(NaN).toJSON() !== null || Date.prototype.toJSON.call({
    toISOString: function () {
      return 1;
    }
  }) !== 1;
}), "Date", {
  toJSON: function (e) {
    var t = r(this);
    var i = o(t);
    if (typeof i != "number" || isFinite(i)) {
      return t.toISOString();
    } else {
      return null;
    }
  }
});