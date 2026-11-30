module.exports = !require("./core-js-_descriptors.js") && !require("./core-js-_fails.js")(function () {
  return Object.defineProperty(require("./core-js-_dom-create.js")("div"), "a", {
    get: function () {
      return 7;
    }
  }).a != 7;
});