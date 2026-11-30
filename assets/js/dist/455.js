var i = 0;
for (var n = ["ms", "moz", "webkit", "o"], r = 0; r < n.length && !window.requestAnimationFrame; ++r) {
  window.requestAnimationFrame = window[n[r] + "RequestAnimationFrame"];
  window.cancelAnimationFrame = window[n[r] + "CancelAnimationFrame"] || window[n[r] + "CancelRequestAnimationFrame"];
}
window.requestAnimationFrame ||= function (e, t) {
  var n = new Date().getTime();
  var r = Math.max(0, 16 - (n - i));
  var o = window.setTimeout(function () {
    e(n + r);
  }, r);
  i = n + r;
  return o;
};
window.cancelAnimationFrame ||= function (e) {
  clearTimeout(e);
};