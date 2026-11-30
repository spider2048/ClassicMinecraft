var n = Date.prototype;
var r = n.toString;
var o = n.getTime;
if (new Date(NaN) + "" != "Invalid Date") {
  require("./19.js")(n, "toString", function () {
    var e = o.call(this);
    if (e == e) {
      return r.call(this);
    } else {
      return "Invalid Date";
    }
  });
}