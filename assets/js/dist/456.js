var i;
var n;
var r = "";
function o(e, t, o, a) {
  e[i](r + t, n == "wheel" ? o : function (e) {
    if (!e) {
      e = window.event;
    }
    var t = {
      originalEvent: e,
      target: e.target || e.srcElement,
      type: "wheel",
      deltaMode: e.type == "MozMousePixelScroll" ? 0 : 1,
      deltaX: 0,
      delatZ: 0,
      preventDefault: function () {
        if (e.preventDefault) {
          e.preventDefault();
        } else {
          e.returnValue = false;
        }
      }
    };
    if (n == "mousewheel") {
      t.deltaY = e.wheelDelta * -0.025;
      if (e.wheelDeltaX) {
        t.deltaX = e.wheelDeltaX * -0.025;
      }
    } else {
      t.deltaY = e.detail;
    }
    return o(t);
  }, a || false);
}
if (window.addEventListener) {
  i = "addEventListener";
} else {
  i = "attachEvent";
  r = "on";
}
n = "onwheel" in document.createElement("div") ? "wheel" : document.onmousewheel !== undefined ? "mousewheel" : "DOMMouseScroll";
module.exports = function (e, t, i) {
  o(e, n, t, i);
  if (n == "DOMMouseScroll") {
    o(e, "MozMousePixelScroll", t, i);
  }
};