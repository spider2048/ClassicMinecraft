require("./21.js")("sup", function (e) {
  return function () {
    return e(this, "sup", "", "");
  };
});