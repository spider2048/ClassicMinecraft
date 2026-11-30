var n = require("./66.js");
var r = require("./8.js")("iterator");
var o = require("./57.js");
module.exports = require("./14.js").getIteratorMethod = function (e) {
  if (e != null) {
    return e[r] || e["@@iterator"] || o[n(e)];
  }
};