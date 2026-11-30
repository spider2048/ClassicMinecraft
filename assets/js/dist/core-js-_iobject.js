var n = require("./core-js-_cof.js");
module.exports = Object("z").propertyIsEnumerable(0) ? Object : function (e) {
  if (n(e) == "String") {
    return e.split("");
  } else {
    return Object(e);
  }
};