module.exports = function (e) {
  return function (e) {
    var t = 0;
    var i = [2, 3, 4, 9, 11, 12, 13, 14, 15];
    var n = 3;
    var r = document.createElement("canvas");
    r.width = n * 184;
    r.height = n * 24;
    var o = r.getContext("2d");
    o.imageSmoothingEnabled = false;
    var a = document.getElementById("hotbar");
    a.appendChild(r);
    a.style.width = n * 184 + "px";
    a.style.marginLeft = n * -184 * 0.5 + "px";
    var s = 0;
    var c = 0;
    function u() {
      if (++s >= c) {
        g.redraw();
      }
    }
    var l = new Image();
    l.onload = u;
    l.src = "assets/textures/hotbar_bg.png";
    var h = new Image();
    h.onload = u;
    h.src = "assets/textures/hotbar_selection.png";
    var f = [2, 9, 3, 4, 13, 14, 8, 6, 5, 16, 15, 11, 12, 23, 22, 21, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39];
    var d = [];
    c = f.length + 2;
    for (var p = 0; p < f.length; p++) {
      var m = new Image();
      m.onload = u;
      m.src = "assets/textures/previews/" + f[p] + ".png";
      d[f[p]] = m;
    }
    e.on("tick", function (n) {
      var r = noa.inputs.state.scrolly;
      if (!(Math.abs(r) < 200)) {
        noa.inputs.state.scrolly = 0;
        var o = r > 0 ? -1 : 1;
        var a = t - o;
        if (a < 0) {
          a = 8;
        }
        if (a > 8) {
          a = 0;
        }
        t = a;
        g.redraw();
        g.currentId = i[t];
        e.emit("setPreviewBlock", g.currentId);
      }
    });
    var g = {
      currentId: i[t],
      setIndex: function (e) {
        if (!(e < 0) && !(e > 8)) {
          t = e;
          this.currentId = i[t];
          this.redraw();
        }
      },
      swap: function (n, r) {
        var o = r || t;
        if (r == null) {
          this.checkExistingSwap(n, i[o], o);
        }
        i[o] = n;
        if (r == null) {
          this.currentId = i[t];
          e.emit("setPreviewBlock", n);
        }
        this.redraw();
      },
      checkExistingSwap: function (e, t, n) {
        for (var r = 0; r < i.length; r++) {
          if (r != n) {
            var o = i[r];
            if (o == e) {
              this.swap(t, r);
              break;
            }
          }
        }
      },
      pick: function (e) {
        var t = false;
        for (var n = 0; n < i.length; n++) {
          var r = i[n];
          if (r == e) {
            this.setIndex(n);
            t = true;
            break;
          }
        }
        if (t) {
          this.redraw();
        } else {
          this.swap(e);
        }
      },
      redraw: function () {
        o.clearRect(0, 0, n * 184, n * 24);
        o.drawImage(l, n * 1, n * 1, n * 182, n * 22);
        for (var e = 0; e < i.length; e++) {
          var r = d[i[e]];
          var a = e * (n * 20) + n * 4;
          o.drawImage(r, a, n * 4, n * 16, n * 16);
        }
        var a = t * (n * 20);
        o.drawImage(h, a, 0, n * 24, n * 24);
      },
      resize: function () {
        var e = n;
        n = 3;
        if (window.innerHeight < 600) {
          n = 2;
        }
        if (n != e) {
          r.width = n * 184;
          r.height = n * 24;
          a.style.width = n * 184 + "px";
          a.style.marginLeft = n * -184 * 0.5 + "px";
          o.imageSmoothingEnabled = false;
          g.redraw();
        }
      }
    };
    g.resize();
    return g;
  }(e);
};