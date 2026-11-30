var n = require("./core-js-_wks.js")("iterator");
var r = false;
try {
  var o = [7][n]();
  o.return = function () {
    r = true;
  };
  Array.from(o, function () {
    throw 2;
  });
} catch (e) {}
module.exports = function (e, t) {
  if (!t && !r) {
    return false;
  }
  var i = false;
  try {
    var o = [7];
    var a = o[n]();
    a.next = function () {
      return {
        done: i = true
      };
    };
    o[n] = function () {
      return a;
    };
    e(o);
  } catch (e) {}
  return i;
};