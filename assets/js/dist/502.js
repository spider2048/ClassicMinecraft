var n = require("./7.js").default;
var r = require("./136.js").default;
var o = require("./vkey.js");
module.exports = function (e, t) {
  return function (e, t, i) {
    var r = 2;
    var a = r + 1;
    var s = window.innerWidth;
    var c = window.innerHeight;
    var u = null;
    var l = Math.floor(c * 0.5) - r * 120;
    var h = Math.floor(s * 0.5);
    var f = null;
    var d = false;
    var p = document.createElement("canvas");
    p.width = s;
    p.height = c;
    var m = p.getContext("2d");
    m.imageSmoothingEnabled = false;
    var g = document.getElementById("menu");
    g.appendChild(p);
    g.style.width = s + "px";
    g.style.height = c + "px";
    var _ = new t().isWebRTCSupported;
    var v = new URLSearchParams(window.location.search);
    var y = window.location.href;
    if (v.has("size")) {
      v.delete("size");
    }
    if (v.has("host")) {
      y = window.location.href.split("?")[0];
      var b = v.get("host");
      v.delete("host");
      v.append("join", b);
      y += "?" + v.toString();
    }
    document.querySelector(".js-copytextarea").value = y;
    var E = new Image();
    E.src = "assets/textures/button.png";
    var T = new Image();
    T.src = "assets/textures/button_over.png";
    function A(e, t, i, n) {
      m.font = r * 12 + "px Minecraft";
      m.textBaseline = "alphabetic";
      m.textAlign = "center";
      var o = r * 2;
      m.fillStyle = "rgb(63,63,63)";
      m.fillText(e, t + o, i + o);
      m.fillStyle = n || "rgb(255,255,255)";
      m.fillText(e, t, i);
    }
    function x(e, t, i, n) {
      return {
        str: e,
        x: t,
        y: i,
        over: false,
        func: n,
        widthscale: 1,
        key: null,
        draw: function () {
          var e = E;
          if (this.over) {
            e = T;
          }
          m.drawImage(e, h + this.x * r - E.width * 0.5 * a * this.widthscale, l + this.y * r, E.width * a * this.widthscale, E.height * a);
          var t = "rgb(255,255,255)";
          if (this.over) {
            t = "rgb(255,255,160)";
          }
          A(this.str, h + this.x * r, l + this.y * r + r * 19, t);
        }
      };
    }
    function S() {
      F = B;
      _e.redraw();
      u = null;
    }
    function C() {
      if (f != null) {
        O();
        f = null;
      }
      var t = "FAR";
      if (e.settings.drawDistance == 1) {
        t = "NORMAL";
      }
      if (e.settings.drawDistance == 2) {
        t = "SHORT";
      }
      if (e.settings.drawDistance == 3) {
        t = "TINY";
      }
      q.str = "Render distance: " + t;
      F = H;
      _e.redraw();
      u = null;
    }
    function P() {
      var e = document.querySelector(".js-copytextarea");
      e.focus();
      e.select();
      d = true;
      _e.redraw();
      setTimeout(function () {
        d = false;
        _e.redraw();
      }, 250);
      try {
        document.execCommand("copy");
      } catch (e) {}
    }
    function R(e) {
      var t = new URLSearchParams(window.location.search);
      var i = window.location.href.split("?")[0];
      if (t.has("size")) {
        t.set("size", e);
      } else {
        t.append("size", e);
      }
      if (t.has("join")) {
        t.delete("join");
      }
      n.getInstance().clearData();
      var r = 128;
      if (e == "small") {
        r = 128;
      }
      if (e == "normal") {
        r = 256;
      }
      if (e == "huge") {
        r = 512;
      }
      n.getInstance().setWorldSize(r);
      i += "?" + t.toString();
      window.location.href = i;
    }
    function M() {
      if (f != null) {
        O();
      }
      f = u;
      var e = F[u];
      var t = e.str;
      var i = "> " + t + " <";
      e.str = i;
      e.over = true;
      e.draw();
      w();
    }
    function O() {
      var e = F[f];
      var t = e.str;
      var i = t.substring(2, t.length - 2);
      e.str = i;
      e.draw();
      f = null;
      I();
    }
    function w() {
      document.addEventListener("keydown", D, false);
    }
    function I() {
      document.removeEventListener("keydown", D);
    }
    function D(t) {
      var i = o[t.keyCode];
      (function (t) {
        var i = F[f].key;
        e.inputs.unbind(i);
        e.inputs.bind(i, t);
        e.settings[i] = t;
        e.emit("saveSettings");
      })(i);
      (function (e) {
        var t = F[f];
        if (t.key == null) {
          O();
          return;
        }
        var i = t.str;
        var n = i.substring(2, i.length - 2).split(":")[0] + ": " + e.toUpperCase();
        t.str = n;
        t.draw();
        f = null;
        I();
      })(i = L(i));
    }
    function L(e) {
      var t = e.indexOf(">");
      if (t == 0) {
        e = e.substring(1, e.length);
      }
      var i = e.lastIndexOf("<");
      if (i == e.length - 1) {
        e = e.substring(0, i);
      }
      return e;
    }
    var F = null;
    var B = [];
    var N = x("Options...", 0, 20, C);
    B.push(N);
    var k = x("Generate new level...", 0, 60, function () {
      F = $;
      _e.redraw();
      u = null;
    });
    B.push(k);
    if (!_ || i) {
      var U = x("Save level..", 0, 100, function () {
        F = re;
        _e.redraw();
        u = null;
      });
      B.push(U);
      var V = x("Load level..", 0, 140, function () {
        F = oe;
        _e.redraw();
        u = null;
      });
      B.push(V);
    } else {
      var G = x("Copy", 0, 140, P);
      B.push(G);
      var z = x("Copy Hidden", 0, 100, P);
      B.push(z);
    }
    var j = x("Back to game", 0, 230, function () {
      _e.close();
    });
    B.push(j);
    var H = [];
    var W = "ON";
    if (!e.settings.music) {
      W = "OFF";
    }
    var X = x("Music: " + W, 0, -20, function () {
      e.emit("toggleMusic");
      var t = "ON";
      if (!e.settings.music) {
        t = "OFF";
      }
      X.str = "Music: " + t;
      X.over = true;
      _e.redraw();
    });
    H.push(X);
    var W = "ON";
    if (!e.settings.sound) {
      W = "OFF";
    }
    var Y = x("Sound: " + W, 0, 20, function () {
      e.emit("toggleSound");
      var t = "ON";
      if (!e.settings.sound) {
        t = "OFF";
      }
      Y.str = "Sound: " + t;
      Y.over = true;
      _e.redraw();
    });
    H.push(Y);
    var W = "ON";
    if (!e.settings.invert) {
      W = "OFF";
    }
    var K = x("Invert mouse: " + W, 0, 60, function () {
      e.emit("toggleInvertMouse");
      var t = "ON";
      if (!e.settings.invert) {
        t = "OFF";
      }
      K.str = "Invert mouse: " + t;
      K.over = true;
      _e.redraw();
    });
    H.push(K);
    var W = "ON";
    if (!e.settings.fps) {
      W = "OFF";
    }
    var Q = x("Show FPS: " + W, 0, 100, function () {
      e.emit("toggleFps");
      var t = "ON";
      if (!e.settings.fps) {
        t = "OFF";
      }
      Q.str = "Show FPS: " + t;
      Q.over = true;
      _e.redraw();
    });
    H.push(Q);
    var q = x("Render distance: FAR", 0, 140, function () {
      e.emit("cycleDrawDistance");
      var t = "FAR";
      if (e.settings.drawDistance == 1) {
        t = "NORMAL";
      }
      if (e.settings.drawDistance == 2) {
        t = "SHORT";
      }
      if (e.settings.drawDistance == 3) {
        t = "TINY";
      }
      q.str = "Render distance: " + t;
      q.over = true;
      _e.redraw();
    });
    H.push(q);
    var Z = x("Controls...", 0, 200, function () {
      F = ae;
      _e.redraw();
      u = null;
    });
    H.push(Z);
    var J = x("Done", 0, 260, S);
    H.push(J);
    var $ = [];
    var ee = x("Small", 0, 50, function () {
      R("small");
    });
    $.push(ee);
    var te = x("Normal", 0, 100, function () {
      R("normal");
    });
    $.push(te);
    var ie = x("Huge", 0, 150, function () {
      R("huge");
    });
    $.push(ie);
    var ne = x("Cancel", 0, 200, S);
    $.push(ne);
    var re = [];
    var ne = x("Cancel", 0, 260, S);
    re.push(ne);
    var oe = [];
    var ne = x("Cancel", 0, 260, S);
    oe.push(ne);
    var ae = [];
    var se = x("Forward: " + L(e.settings.forward).toUpperCase(), -115, -20, M);
    ae.push(se);
    var ce = x("Left: " + L(e.settings.left).toUpperCase(), 115, -20, M);
    ae.push(ce);
    var j = x("Back: " + L(e.settings.backward).toUpperCase(), -115, 20, M);
    ae.push(j);
    var ue = x("Right: " + L(e.settings.right).toUpperCase(), 115, 20, M);
    ae.push(ue);
    var le = x("Jump: " + L(e.settings.jump).toUpperCase(), -115, 60, M);
    ae.push(le);
    var he = x("Build: " + L(e.settings.build).toUpperCase(), 115, 60, M);
    ae.push(he);
    var fe = x("Chat: " + L(e.settings.chat).toUpperCase(), -115, 100, M);
    ae.push(fe);
    var de = x("Toggle fog: " + L(e.settings.fog).toUpperCase(), 115, 100, M);
    ae.push(de);
    var pe = x("Save location: " + L(e.settings.saveLoc).toUpperCase(), -115, 140, M);
    ae.push(pe);
    var me = x("Load location: " + L(e.settings.loadLoc).toUpperCase(), 115, 140, M);
    ae.push(me);
    se.widthscale = 0.7;
    ce.widthscale = 0.7;
    j.widthscale = 0.7;
    ue.widthscale = 0.7;
    le.widthscale = 0.7;
    he.widthscale = 0.7;
    fe.widthscale = 0.7;
    de.widthscale = 0.7;
    pe.widthscale = 0.7;
    me.widthscale = 0.7;
    se.key = "forward";
    ce.key = "left";
    j.key = "backward";
    ue.key = "right";
    le.key = "jump";
    he.key = "build";
    fe.key = "chat";
    de.key = "fog";
    pe.key = "saveLoc";
    me.key = "loadLoc";
    var J = x("Done", 0, 260, C);
    ae.push(J);
    F = B;
    var ge = "ontouchstart" in window || navigator.msMaxTouchPoints;
    var _e = {
      isOpen: false,
      mouseIsOut: false,
      open: function () {
        if (!ge) {
          F = B;
          _e.redraw();
          g.style.display = "block";
          g.addEventListener("mousemove", this.mousemove, false);
          g.addEventListener("mouseout", this.mouseout);
          document.addEventListener("mousedown", this.press, false);
          document.exitPointerLock();
          _e.isOpen = true;
          e.inputs.state.active = false;
        }
      },
      close: function (t) {
        if (!ge) {
          if (f != null) {
            O();
            f = null;
          }
          g.style.display = "none";
          g.removeEventListener("mousemove", this.mousemove);
          g.removeEventListener("mouseout", this.mouseout);
          document.removeEventListener("mousedown", this.press);
          if (!t) {
            var i = document.getElementById("noa-container");
            setTimeout(function () {
              if (i != null && !_e.mouseIsOut) {
                i.requestPointerLock();
              }
            }, 200);
          }
          _e.isOpen = false;
          e.inputs.state.active = true;
        }
      },
      mouseout: function (e) {
        _e.mouseIsOut = true;
      },
      mousemove: function (e) {
        _e.mouseIsOut = false;
        var t = e.layerX;
        var i = e.layerY;
        var n = null;
        for (var o = 0; o < F.length; o++) {
          var s = F[o];
          s.over = false;
          var c = h + s.x * r - E.width * 0.5 * a;
          var f = l + s.y * r;
          var d = c + E.width * a;
          var p = f + E.height * a;
          if (t > c && t < d && i > f && i < p) {
            n = o;
            break;
          }
        }
        if (n != null && n != u) {
          F[n].over = true;
          _e.redraw();
        }
        if (n == null && u != null) {
          F[u].over = false;
          _e.redraw();
        }
        u = n;
      },
      press: function (e) {
        if (F[u] != null) {
          var t = F[u].func;
          if (t != null) {
            t();
          }
        }
      },
      redraw: function () {
        m.clearRect(0, 0, s, c);
        m.strokeStyle = "rgba(255,255,255,1)";
        m.lineWidth = r;
        m.fillStyle = "rgba(0,0,0,0.6)";
        m.fillRect(0, 0, s, c);
        var e = Math.floor(c * 0.5) - r * 120;
        var t = Math.floor(s * 0.5);
        var i = "Game menu";
        if (F == H) {
          i = "Options";
          e -= r * 40;
        }
        if (F == $) {
          i = "Generate new level";
        }
        if (F == re) {
          i = "Save level";
        }
        if (F == oe) {
          i = "Load level";
        }
        if (F == ae) {
          i = "Controls";
          e -= r * 40;
        }
        A(i, t, e);
        if (F == re || F == oe) {
          A("<html>", t, e + r * 120);
        }
        for (var n = 0; n < F.length; n++) {
          F[n].draw();
        }
        if (F == B && _) {
          var o = r * 300;
          var a = r * 30;
          m.fillStyle = "rgba(0,0,0,1)";
          if (d) {
            m.fillStyle = "rgba(127,127,127,1)";
          }
          m.fillRect(s * 0.5 - o * 0.5, c * 0.5 - r * 20, o, a);
          m.save();
          m.rect(s * 0.5 - o * 0.5, c * 0.5 - r * 20, o, a);
          m.clip();
          A(y, t, c * 0.5 - r * 0);
          m.restore();
          m.strokeRect(s * 0.5 - o * 0.5, c * 0.5 - r * 20, o, a);
        }
      },
      resize: function () {
        r = 2;
        if (window.innerHeight < 600) {
          r = 1;
        }
        a = r * 1.5;
        s = window.innerWidth;
        c = window.innerHeight;
        l = Math.floor(c * 0.5) - r * 120;
        h = Math.floor(s * 0.5);
        p.width = s;
        p.height = c;
        g.style.width = s + "px";
        g.style.height = c + "px";
        m.imageSmoothingEnabled = false;
        if (_e.isOpen) {
          _e.redraw();
        }
      }
    };
    _e.resize();
    _e.close();
    return _e;
  }(e, r, t);
};