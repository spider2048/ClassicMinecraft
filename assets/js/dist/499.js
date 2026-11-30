module.exports = function () {
  return function () {
    var e = 2;
    var t = window.innerWidth;
    var i = window.innerHeight;
    var n = document.createElement("canvas");
    n.width = t;
    n.height = i;
    var r = n.getContext("2d");
    r.imageSmoothingEnabled = false;
    var o = document.getElementById("progress");
    o.appendChild(n);
    o.style.width = t + "px";
    o.style.height = i + "px";
    var a = document.createElement("canvas");
    a.width = 128;
    a.height = 128;
    var s = a.getContext("2d");
    s.imageSmoothingEnabled = false;
    var c = 0;
    var u = new Image();
    u.onload = function () {
      if (++c >= 1) {
        s.drawImage(this, 0, 0, 128, 128);
        s.fillStyle = "rgba(0,0,0,0.7)";
        s.fillRect(0, 0, 128, 128);
        l = r.createPattern(a, "repeat");
        h.redraw();
      }
    };
    u.src = "assets/textures/dirt.png";
    var l = r.createPattern(a, "repeat");
    var h = {
      headline: "Generating level",
      task: "",
      percent: 0,
      isOpen: true,
      show: function () {
        h.isOpen = true;
        h.redraw();
        o.style.display = "block";
      },
      hide: function () {
        h.isOpen = false;
        o.style.display = "none";
      },
      tick: function () {
        h.redraw();
      },
      redraw: function () {
        r.clearRect(0, 0, t, i);
        r.fillStyle = "rgb(0,0,0)";
        r.fillStyle = l;
        r.fillRect(0, 0, t, i);
        var n = Math.floor(i * 0.5) - e * 25;
        var o = Math.floor(t * 0.5);
        r.font = e * 14 + "px Minecraft";
        r.textBaseline = "alphabetic";
        r.textAlign = "center";
        var a = e * 2;
        r.fillStyle = "rgb(63,63,63)";
        r.fillText(h.headline, o + a, n + a);
        r.fillText(h.task, o + a, n + e * 50 + a);
        r.fillStyle = "rgb(255,255,255)";
        r.fillText(h.headline, o, n);
        r.fillText(h.task, o, n + e * 50);
        r.fillStyle = "rgb(128,128,128)";
        r.fillRect(o - e * 100, n + e * 60, e * 200, e * 4);
        var s = Math.min(1, h.percent / 100);
        r.fillStyle = "rgb(128,255,128)";
        r.fillRect(o - e * 100, n + e * 60, Math.round(s * 200) * e, e * 4);
      },
      resize: function () {
        if (h.isOpen) {
          e = 2;
          if (window.innerHeight < 600) {
            e = 1;
          }
          t = window.innerWidth;
          i = window.innerHeight;
          n.width = t;
          n.height = i;
          o.style.width = t + "px";
          o.style.height = i + "px";
          r.imageSmoothingEnabled = false;
          h.redraw();
        }
      }
    };
    h.resize();
    h.hide();
    return h;
  }(hotbar);
};