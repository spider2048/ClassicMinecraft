var t = require("./core-js-global.js");
function i(e) {
  try {
    if (!t.localStorage) {
      return false;
    }
  } catch (e) {
    return false;
  }
  var i = t.localStorage[e];
  return i != null && String(i).toLowerCase() === "true";
}
module.exports = function (e, t) {
  if (i("noDeprecation")) {
    return e;
  }
  var n = false;
  return function () {
    if (!n) {
      if (i("throwDeprecation")) {
        throw new Error(t);
      }
      if (i("traceDeprecation")) {
        console.trace(t);
      } else {
        console.warn(t);
      }
      n = true;
    }
    return e.apply(this, arguments);
  };
};