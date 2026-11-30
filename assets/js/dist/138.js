module.exports = !require("./core-js-_descriptors.js") && !require("./core-js-_fails.js")(function () {
  return Object.defineProperty(require("./95.js")("div"), "a", {
    get: function () {
      return 7;
    }
  }).a != 7;
});