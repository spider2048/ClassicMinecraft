module.exports = !require("./core-js-_fails.js")(function () {
  return Object.defineProperty({}, "a", {
    get: function () {
      return 7;
    }
  }).a != 7;
});