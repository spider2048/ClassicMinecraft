module.exports = function (e) {
  return function (e) {
    var t = 2;
    var i = document.createElement("canvas");
    i.width = t * 256;
    i.height = t * 34;
    var n = i.getContext("2d");
    n.imageSmoothingEnabled = false;
    var r = document.getElementById("version");
    r.appendChild(i);
    r.style.width = t * 256 + "px";
    r.style.height = t * 34 + "px";
    var o = {
      showFps: false,
      fps: 0,
      chunkUpdates: 0,
      lastRedraw: 0,
      redrawInterval: 1000,
      redraw: function () {
        if (!(performance.now() < o.lastRedraw + o.redrawInterval)) {
          o.lastRedraw = performance.now();
          n.clearRect(0, 0, t * 256, t * 34);
          n.font = t * 14 + "px Minecraft, sans-serif";
          n.textBaseline = "alphabetic";
          n.textAlign = "left";
          var e = t * 0;
          var i = t * 13;
          var r = t * 2;
          n.fillStyle = "rgb(63,63,63)";
          n.fillText("0.0.23a_01", e + r, i + r);
          if (o.showFps) {
            n.fillText(o.fps + " fps, " + o.chunkUpdates + " chunk updates", e + r, i * 2 + t * 4 + r);
          }
          n.fillStyle = "rgb(255,255,255)";
          n.fillText("0.0.23a_01", e, i);
          if (o.showFps) {
            n.fillText(o.fps + " fps, " + o.chunkUpdates + " chunk updates", e, i * 2 + t * 4);
          }
          o.chunkUpdates = 0;
        }
      },
      resize: function () {
        var e = t;
        t = 2;
        if (window.innerHeight < 600) {
          t = 1;
        }
        if (t != e) {
          i.width = t * 256;
          i.height = t * 34;
          r.style.width = t * 256 + "px";
          r.style.height = t * 34 + "px";
          n.imageSmoothingEnabled = false;
          o.lastRedraw = 0;
          o.redraw();
        }
      }
    };
    o.resize();
    o.redraw();
    return o;
  }();
};