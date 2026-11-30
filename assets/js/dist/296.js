require("./21.js")("blink", function (e) {
  return function () {
    return e(this, "blink", "", "");
  };
});