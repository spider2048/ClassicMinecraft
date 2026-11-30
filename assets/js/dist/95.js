var n = require("./6.js");
var r = require("./core-js-_global.js").document;
var o = n(r) && n(r.createElement);
module.exports = function (e) {
  if (o) {
    return r.createElement(e);
  } else {
    return {};
  }
};