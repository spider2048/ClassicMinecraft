var n = require("./core-js-_an-object.js");
module.exports = function (e, t, i, r) {
  try {
    if (r) {
      return t(n(i)[0], i[1]);
    } else {
      return t(i);
    }
  } catch (t) {
    var o = e.return;
    if (o !== undefined) {
      n(o.call(e));
    }
    throw t;
  }
};