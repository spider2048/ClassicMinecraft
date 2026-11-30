var n = require("./core-js-_a-function.js");
module.exports = function (e, t, i) {
  n(e);
  if (t === undefined) {
    return e;
  }
  switch (i) {
    case 1:
      return function (i) {
        return e.call(t, i);
      };
    case 2:
      return function (i, n) {
        return e.call(t, i, n);
      };
    case 3:
      return function (i, n, r) {
        return e.call(t, i, n, r);
      };
  }
  return function () {
    return e.apply(t, arguments);
  };
};