module.exports = !require("./13.js") && !require("./3.js")(function () {
  return Object.defineProperty(require("./95.js")("div"), "a", {
    get: function () {
      return 7;
    }
  }).a != 7;
});