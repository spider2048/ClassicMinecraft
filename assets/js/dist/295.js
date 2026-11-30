require("./21.js")("big", function (e) {
  return function () {
    return e(this, "big", "", "");
  };
});