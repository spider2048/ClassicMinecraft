var n = require("./core-js-_is-object.js");
var r = require("./core-js-_an-object.js");
function o(e, t) {
  r(e);
  if (!n(t) && t !== null) {
    throw TypeError(t + ": can't set as prototype!");
  }
}
module.exports = {
  set: Object.setPrototypeOf || ("__proto__" in {} ? function (e, t, n) {
    try {
      (n = require("./core-js-_ctx.js")(Function.call, require("./core-js-_object-gopd.js").f(Object.prototype, "__proto__").set, 2))(e, []);
      t = !(e instanceof Array);
    } catch (e) {
      t = true;
    }
    return function (e, i) {
      o(e, i);
      if (t) {
        e.__proto__ = i;
      } else {
        n(e, i);
      }
      return e;
    };
  }({}, false) : undefined),
  check: o
};