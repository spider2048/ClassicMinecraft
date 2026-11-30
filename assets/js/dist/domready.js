var n;
var r;
var o;
var a;
var s;
r = [];
o = document;
a = o.documentElement.doScroll;
if (!(s = (a ? /^loaded|^c/ : /^loaded|^i|^c/).test(o.readyState))) {
  o.addEventListener("DOMContentLoaded", n = function () {
    o.removeEventListener("DOMContentLoaded", n);
    s = 1;
    while (n = r.shift()) {
      n();
    }
  });
}
module.exports = function (e) {
  if (s) {
    setTimeout(e, 0);
  } else {
    r.push(e);
  }
};