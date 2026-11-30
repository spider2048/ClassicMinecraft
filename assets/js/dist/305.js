require("./21.js")("sub", function (e) {
  return function () {
    return e(this, "sub", "", "");
  };
});