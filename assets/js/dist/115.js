var n = require("./core-js-_classof.js");
var r = require("./core-js-_wks.js")("iterator");
var o = require("./core-js-_iterators.js");
module.exports = require("./core-js-_core.js").getIteratorMethod = function (e) {
  if (e != null) {
    return e[r] || e["@@iterator"] || o[n(e)];
  }
};