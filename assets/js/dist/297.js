require("./21.js")("bold", function (e) {
  return function () {
    return e(this, "b", "", "");
  };
});