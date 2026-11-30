require("./21.js")("strike", function (e) {
  return function () {
    return e(this, "strike", "", "");
  };
});