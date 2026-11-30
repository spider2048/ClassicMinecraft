var n = require("./core-js-_string-at.js")(true);
require("./core-js-_iter-define.js")(String, "String", function (e) {
  this._t = String(e);
  this._i = 0;
}, function () {
  var e;
  var t = this._t;
  var i = this._i;
  if (i >= t.length) {
    return {
      value: undefined,
      done: true
    };
  } else {
    e = n(t, i);
    this._i += e.length;
    return {
      value: e,
      done: false
    };
  }
});