var n = require("./core-js-_export.js");
var r = require("./core-js-_an-object.js");
function o(e) {
  this._t = r(e);
  this._i = 0;
  var t;
  var i = this._k = [];
  for (t in e) {
    i.push(t);
  }
}
require("./core-js-_iter-create.js")(o, "Object", function () {
  var e;
  var t = this._k;
  do {
    if (this._i >= t.length) {
      return {
        value: undefined,
        done: true
      };
    }
  } while (!((e = t[this._i++]) in this._t));
  return {
    value: e,
    done: false
  };
});
n(n.S, "Reflect", {
  enumerate: function (e) {
    return new o(e);
  }
});