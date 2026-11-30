require("./21.js")("italics", function (e) {
  return function () {
    return e(this, "i", "", "");
  };
});