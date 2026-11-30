require("./core-js-_string-html.js")("italics", function (e) {
  return function () {
    return e(this, "i", "", "");
  };
});