module.exports = function (e) {
  return function (e) {
    var t = 1;
    var i = false;
    var n = {
      x: 0,
      y: 0
    };
    var r = {
      x: 0,
      y: 0
    };
    var o = document.createElement("canvas");
    o.width = t * 480;
    o.height = t * 300;
    var a = o.getContext("2d");
    a.imageSmoothingEnabled = false;
    var s = document.getElementById("previewWindow");
    s.appendChild(o);
    s.style.width = t * 480 + "px";
    s.style.height = t * 300 + "px";
    var c = 0;
    var u = 0;
    function l() {
      if (++c >= u) {
        m.redraw();
      }
    }
    var h = [2, 9, 3, 4, 13, 14, 8, 6, 5, 16, 15, 11, 12, 23, 22, 21, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39];
    var f = [];
    u = h.length;
    for (var d = 0; d < h.length; d++) {
      var p = new Image();
      p.onload = l;
      p.src = "assets/textures/previews/" + h[d] + ".png";
      f[d] = p;
    }
    var m = {
      isOpen: false,
      open: function () {
        i = false;
        m.redraw();
        s.style.display = "block";
        s.addEventListener("mousemove", this.mousemove, false);
        document.addEventListener("mousedown", this.select, false);
        document.exitPointerLock();
        m.isOpen = true;
      },
      close: function () {
        s.style.display = "none";
        s.removeEventListener("mousemove", this.mousemove);
        document.removeEventListener("mousedown", this.select);
        var e = document.getElementById("noa-container");
        if (e != null) {
          e.requestPointerLock();
        }
        m.isOpen = false;
      },
      mousemove: function (e) {
        var o = function (e) {
          var t = e.target;
          var i = 0;
          var n = 0;
          while (t && !isNaN(t.offsetLeft) && !isNaN(t.offsetTop)) {
            i += t.offsetLeft - t.scrollLeft;
            n += t.offsetTop - t.scrollTop;
            t = t.offsetParent;
          }
          i = e.clientX - i;
          n = e.clientY - n;
          return {
            x: i,
            y: n
          };
        }(e);
        var a = o.x;
        var s = o.y;
        var c = Math.floor((a + t * 8) / (t * 50)) - 1;
        var u = Math.floor((s + t * 32) / (t * 50)) - 2;
        if (c < 0 || c > 7 || u < 0 || u > 3) {
          if (i) {
            i = false;
            n.x = null;
            n.y = null;
            m.redraw();
          }
        } else {
          r.x = n.x;
          r.y = n.y;
          i = true;
          n.x = c;
          n.y = u;
          if (n.x != r.x || n.y != r.y) {
            m.redraw();
          }
        }
      },
      select: function (t) {
        m.close();
        if (i) {
          var r = n.y * 8 + n.x;
          var o = h[r];
          e.swap(o);
        }
      },
      redraw: function () {
        a.clearRect(0, 0, t * 480, t * 300);
        a.fillStyle = "rgba(0,0,0,0.6)";
        a.fillRect(0, 0, t * 480, t * 300);
        (function (e, i, n) {
          a.font = t * 16 + "px Minecraft";
          a.textBaseline = "alphabetic";
          a.textAlign = "center";
          var r = t * 2;
          a.fillStyle = "rgb(63,63,63)";
          a.fillText(e, i + r, n + r);
          a.fillStyle = "rgb(255,255,255)";
          a.fillText(e, i, n);
        })("Select block", t * 480 * 0.5, t * 40);
        var e = t * 48;
        var r = t * 82;
        var o = null;
        if (i) {
          a.fillStyle = "rgba(255,255,255,0.6)";
          var s = n.x * (t * 50) + e - t * 10;
          var c = n.y * (t * 50) + r - t * 10;
          a.fillRect(s, c, t * 52, t * 52);
          o = n.y * 8 + n.x;
        }
        var s = 0;
        var c = 0;
        for (var u = 0; u < h.length; u++) {
          var l = f[u];
          var d = 32;
          var p = 0;
          if (u == o) {
            d = 52;
            p = 10;
          }
          var m = s * (t * 50) + e - p * t;
          var g = c * (t * 50) + r - p * t;
          a.drawImage(l, m, g, d * t, d * t);
          if (++s >= 8) {
            ++c;
            s = 0;
          }
        }
      },
      resize: function () {
        var e = t;
        t = 2;
        if (window.innerHeight < 900) {
          t = 1;
        }
        if (t != e) {
          o.width = t * 480;
          o.height = t * 300;
          s.style.width = t * 480 + "px";
          s.style.height = t * 300 + "px";
          a.imageSmoothingEnabled = false;
          m.redraw();
        }
      }
    };
    m.close();
    m.resize();
    return m;
  }(e);
};