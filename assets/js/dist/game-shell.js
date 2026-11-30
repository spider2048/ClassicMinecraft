function n(e) {
  return (n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof e;
    }
  })(e);
}
var r = require("./events.js").EventEmitter;
var o = require("./util-browser.js");
var a = require("./domready.js");
var s = require("./vkey-extended.js");
var c = require("./invert-hash.js");
var u = require("./uniq.js");
var l = require("./binary-search-bounds.js");
var h = require("./iota-array.js");
var f = Math.min;
require("./raf-polyfill.js");
var d = require("./mousewheel-polyfill.js");
var p = require("./hrtime-polyfill.js");
var m = function () {
  var e;
  var t;
  var i = new Array(256);
  for (e = 0; e < 256; ++e) {
    i[e] = "UNK";
  }
  for (e in s) {
    if ((t = s[e]).charAt(0) === "<" && t.charAt(t.length - 1) === ">") {
      t = t.substring(1, t.length - 1);
    }
    t = t.replace(/\s/g, "-");
    i[parseInt(e)] = t;
  }
  return i;
}();
var g = u(Object.keys(c(m)));
function _(e) {
  return l.eq(g, e);
}
function v(e) {
  return _(m[e]);
}
function y() {
  r.call(this);
  this._curKeyState = new Array(g.length);
  this._pressCount = new Array(g.length);
  this._releaseCount = new Array(g.length);
  this._tickInterval = null;
  this._rafHandle = null;
  this._tickRate = 0;
  this._lastTick = p();
  this._frameTime = 0;
  this._paused = true;
  this._width = 0;
  this._height = 0;
  this._wantFullscreen = false;
  this._wantPointerLock = false;
  this._fullscreenActive = false;
  this._pointerLockActive = false;
  this._rafFunction = C.bind(undefined, this, true);
  this.preventDefaults = true;
  this.stopPropagation = false;
  for (var e = 0; e < g.length; ++e) {
    this._curKeyState[e] = false;
    this._pressCount[e] = this._releaseCount[e] = 0;
  }
  this.element = null;
  this.bindings = {};
  this.frameSkip = 100;
  this.tickCount = 0;
  this.frameCount = 0;
  this.startTime = p();
  this.tickTime = this._tickRate;
  this.frameTime = 10;
  this.stickyFullscreen = false;
  this.stickyPointerLock = false;
  this.scroll = [0, 0, 0];
  this.mouseX = 0;
  this.mouseY = 0;
  this.prevMouseX = 0;
  this.prevMouseY = 0;
}
o.inherits(y, r);
var b = y.prototype;
function E(e, t, i) {
  if (i in t) {
    var n = t[i];
    var r = 0;
    for (var o = 0, a = n.length; o < a; ++o) {
      r += e[_(n[o])];
    }
    return r;
  }
  var s = _(i);
  if (s >= 0) {
    return e[s];
  } else {
    return 0;
  }
}
function T(e) {
  var t = e.element;
  if (e._wantFullscreen && !e._fullscreenActive) {
    (t.requestFullscreen || t.requestFullScreen || t.webkitRequestFullscreen || t.webkitRequestFullScreen || t.mozRequestFullscreen || t.mozRequestFullScreen || function () {}).call(t);
  }
  if (e._wantPointerLock && !e._pointerLockActive) {
    (t.requestPointerLock || t.webkitRequestPointerLock || t.mozRequestPointerLock || t.msRequestPointerLock || t.oRequestPointerLock || function () {}).call(t);
  }
}
b.keyNames = g;
b.bind = function (e) {
  var t;
  var i;
  t = e in this.bindings ? this.bindings[e] : [];
  for (var n = 1, r = arguments.length; n < r; ++n) {
    if (_(i = arguments[n]) >= 0) {
      t.push(i);
    } else if (i in this.bindings) {
      for (var o = this.bindings[i], a = 0; a < o.length; ++a) {
        t.push(o[a]);
      }
    }
  }
  if ((t = u(t)).length > 0) {
    this.bindings[e] = t;
  }
  this.emit("bind", e, t);
};
b.unbind = function (e) {
  if (e in this.bindings) {
    delete this.bindings[e];
  }
  this.emit("unbind", e);
};
b.down = function (e) {
  return function (e, t, i) {
    if (i in t) {
      var n = t[i];
      for (var r = 0, o = n.length; r < o; ++r) {
        if (e[_(n[r])]) {
          return true;
        }
      }
      return false;
    }
    var a = _(i);
    return a >= 0 && e[a];
  }(this._curKeyState, this.bindings, e);
};
b.wasDown = function (e) {
  return this.down(e) || !!this.press(e);
};
b.up = function (e) {
  return !this.down(e);
};
b.wasUp = function (e) {
  return this.up(e) || !!this.release(e);
};
b.press = function (e) {
  return E(this._pressCount, this.bindings, e);
};
b.release = function (e) {
  return E(this._releaseCount, this.bindings, e);
};
Object.defineProperty(b, "paused", {
  get: function () {
    return this._paused;
  },
  set: function (e) {
    if (!!e !== this._paused) {
      if (this._paused) {
        this._paused = false;
        this._lastTick = p() - Math.floor(this._frameTime * this._tickRate);
        this._tickInterval = setInterval(C, this._tickRate, this, false);
        this._rafHandle = requestAnimationFrame(this._rafFunction);
      } else {
        this._paused = true;
        this._frameTime = f(1, (p() - this._lastTick) / this._tickRate);
        clearInterval(this._tickInterval);
      }
    }
  }
});
var A = document.exitFullscreen || document.cancelFullscreen || document.cancelFullScreen || document.webkitCancelFullscreen || document.webkitCancelFullScreen || document.mozCancelFullscreen || document.mozCancelFullScreen || function () {};
Object.defineProperty(b, "fullscreen", {
  get: function () {
    return this._fullscreenActive;
  },
  set: function (e) {
    if (!e) {
      this._wantFullscreen = false;
      if (document.fullscreen || document.mozFullScreen || document.webkitIsFullScreen || false) {
        A.call(document);
      }
    } else {
      this._wantFullscreen = true;
      T(this);
    }
    return this._fullscreenActive;
  }
});
var x = document.exitPointerLock || document.webkitExitPointerLock || document.mozExitPointerLock || function () {};
function S(e, t, i) {
  if (e._curKeyState[t] !== i) {
    if (i) {
      e._pressCount[t]++;
    } else {
      e._releaseCount[t]++;
    }
    e._curKeyState[t] = i;
  }
}
function C(e, t) {
  (function (e) {
    var t;
    var i;
    var n;
    var r = p() + e.frameSkip;
    var o = e._pressCount;
    var a = e._releaseCount;
    var s = e._tickRate;
    var c = g.length;
    while (!e._paused && p() >= e._lastTick + s) {
      if (p() > r) {
        e._lastTick = p() + s;
        return;
      }
      i = p();
      e.emit("tick");
      n = p();
      e.tickTime = n - i;
      ++e.tickCount;
      e._lastTick += s;
      t = 0;
      for (; t < c; ++t) {
        o[t] = a[t] = 0;
      }
      if (e._pointerLockActive) {
        e.prevMouseX = e.mouseX = e.width >> 1;
        e.prevMouseY = e.mouseY = e.height >> 1;
      } else {
        e.prevMouseX = e.mouseX;
        e.prevMouseY = e.mouseY;
      }
      e.scroll[0] = e.scroll[1] = e.scroll[2] = 0;
    }
  })(e);
  if (t) {
    (function (e) {
      var t;
      e._rafHandle = requestAnimationFrame(e._rafFunction);
      t = e._paused ? e._frameTime : f(1, (p() - e._lastTick) / e._tickRate);
      ++e.frameCount;
      var i = p();
      e.emit("render", t);
      var n = p();
      e.frameTime = n - i;
    })(e);
  }
}
function P(e, t) {
  if (e.preventDefaults) {
    t.preventDefault();
  }
  if (e.stopPropagation) {
    t.stopPropagation();
  }
}
function R(e, t) {
  if (function (e) {
    return document.activeElement === document.body || document.activeElement === e.element;
  }(e)) {
    P(e, t);
    if (t.metaKey) {
      w(e, t);
    } else {
      var i = v(t.keyCode || t.char || t.which || t.charCode);
      if (i >= 0) {
        S(e, i, true);
      }
    }
  }
}
Object.defineProperty(b, "pointerLock", {
  get: function () {
    return this._pointerLockActive;
  },
  set: function (e) {
    if (e) {
      this._wantPointerLock = true;
      T(this);
    } else {
      this._wantPointerLock = false;
      x.call(document);
    }
    return this._pointerLockActive;
  }
});
Object.defineProperty(b, "width", {
  get: function () {
    return this.element.clientWidth;
  }
});
Object.defineProperty(b, "height", {
  get: function () {
    return this.element.clientHeight;
  }
});
var M = h(32).map(function (e) {
  return _("mouse-" + (e + 1));
});
function O(e, t) {
  P(e, t);
  (function (e, t) {
    for (var i = 0; i < 32; ++i) {
      S(e, M[i], !!(t & 1 << i));
    }
  })(e, 0);
  return false;
}
function w(e, t) {
  var i;
  var n = g.length;
  var r = e._curKeyState;
  var o = e._releaseCount;
  for (i = 0; i < n; ++i) {
    if (r[i]) {
      ++o[i];
    }
    r[i] = false;
  }
  return false;
}
function I() {
  var e = document.createElement("div");
  e.tabindex = 1;
  e.style.position = "absolute";
  e.style.left = "0px";
  e.style.right = "0px";
  e.style.top = "0px";
  e.style.bottom = "0px";
  e.style.height = "100%";
  e.style.overflow = "hidden";
  document.body.appendChild(e);
  document.body.style.overflow = "hidden";
  document.body.style.height = "100%";
  return e;
}
module.exports = function (e) {
  var t = !!(e = e || {}).fullscreen;
  var i = t;
  if (n(e.pointerLock) !== undefined) {
    i = !!e.pointerLock;
  }
  var r = new y();
  r._tickRate = e.tickRate || 30;
  r.frameSkip = e.frameSkip || (r._tickRate + 5) * 5;
  r.stickyFullscreen = !!e.stickyFullscreen || !!e.sticky;
  r.stickyPointerLock = !!e.stickyPointerLock || !!e.sticky;
  if (e.bindings) {
    r.bindings = e.bindings;
  }
  setTimeout(function () {
    a(function () {
      var o = e.element;
      if (typeof o == "string") {
        var a = document.querySelector(o);
        a ||= document.getElementById(o);
        a ||= document.getElementByClass(o)[0];
        a ||= I();
        r.element = a;
      } else if (n(o) === "object" && o) {
        r.element = o;
      } else {
        r.element = typeof o == "function" ? o() : I();
      }
      if (r.element.style) {
        r.element.style["-webkit-touch-callout"] = "none";
        r.element.style["-webkit-user-select"] = "none";
        r.element.style["-khtml-user-select"] = "none";
        r.element.style["-moz-user-select"] = "none";
        r.element.style["-ms-user-select"] = "none";
        r.element.style["user-select"] = "none";
      }
      r._width = r.element.clientWidth;
      r._height = r.element.clientHeight;
      var s = function (e, t) {
        var i = e.element.clientWidth | 0;
        var n = e.element.clientHeight | 0;
        if (i !== e._width || n !== e._height) {
          e._width = i;
          e._height = n;
          e.emit("resize", i, n);
        }
      }.bind(undefined, r);
      if (typeof MutationObserver != "undefined") {
        new MutationObserver(s).observe(r.element, {
          attributes: true,
          subtree: true
        });
      } else {
        r.element.addEventListener("DOMSubtreeModified", s, false);
      }
      window.addEventListener("resize", s, false);
      window.addEventListener("keydown", R.bind(undefined, r), false);
      window.addEventListener("keyup", function (e, t) {
        P(e, t);
        var i = v(t.keyCode || t.char || t.which || t.charCode);
        if (i >= 0) {
          S(e, i, false);
        }
      }.bind(undefined, r), false);
      r.element.oncontextmenu = function (e, t) {
        P(e, t);
        return false;
      }.bind(undefined, r);
      r.element.addEventListener("mousedown", function (e, t) {
        P(e, t);
        S(e, M[t.button], true);
        return false;
      }.bind(undefined, r), false);
      r.element.addEventListener("mouseup", function (e, t) {
        P(e, t);
        S(e, M[t.button], false);
        return false;
      }.bind(undefined, r), false);
      r.element.addEventListener("mousemove", function (e, t) {
        P(e, t);
        if (e._pointerLockActive) {
          var i = t.movementX || t.mozMovementX || t.webkitMovementX || 0;
          var n = t.movementY || t.mozMovementY || t.webkitMovementY || 0;
          e.mouseX += i;
          e.mouseY += n;
        } else {
          e.mouseX = t.clientX - e.element.offsetLeft;
          e.mouseY = t.clientY - e.element.offsetTop;
        }
        return false;
      }.bind(undefined, r), false);
      r.element.addEventListener("mouseenter", function (e, t) {
        P(e, t);
        if (e._pointerLockActive) {
          e.prevMouseX = e.mouseX = e.width >> 1;
          e.prevMouseY = e.mouseY = e.height >> 1;
        } else {
          e.prevMouseX = e.mouseX = t.clientX - e.element.offsetLeft;
          e.prevMouseY = e.mouseY = t.clientY - e.element.offsetTop;
        }
        return false;
      }.bind(undefined, r), false);
      var c = O.bind(undefined, r);
      r.element.addEventListener("mouseleave", c, false);
      r.element.addEventListener("mouseout", c, false);
      window.addEventListener("mouseleave", c, false);
      window.addEventListener("mouseout", c, false);
      var u = w.bind(undefined, r);
      r.element.addEventListener("blur", u, false);
      r.element.addEventListener("focusout", u, false);
      r.element.addEventListener("focus", u, false);
      window.addEventListener("blur", u, false);
      window.addEventListener("focusout", u, false);
      window.addEventListener("focus", u, false);
      d(r.element, function (e, t) {
        P(e, t);
        var i = 1;
        switch (t.deltaMode) {
          case 0:
            i = 1;
            break;
          case 1:
            i = 12;
            break;
          case 2:
            i = e.height;
        }
        e.scroll[0] += t.deltaX * i;
        e.scroll[1] += t.deltaY * i;
        e.scroll[2] += t.deltaZ * i || 0;
        return false;
      }.bind(undefined, r), false);
      var l = function (e) {
        e._fullscreenActive = document.fullscreen || document.mozFullScreen || document.webkitIsFullScreen || false;
        if (!e.stickyFullscreen && e._fullscreenActive) {
          e._wantFullscreen = false;
        }
      }.bind(undefined, r);
      document.addEventListener("fullscreenchange", l, false);
      document.addEventListener("mozfullscreenchange", l, false);
      document.addEventListener("webkitfullscreenchange", l, false);
      r.element.addEventListener("click", T.bind(undefined, r), false);
      var h = function (e, t) {
        e._pointerLockActive = e.element === (document.pointerLockElement || document.mozPointerLockElement || document.webkitPointerLockElement || null);
        if (!e.stickyPointerLock && e._pointerLockActive) {
          e._wantPointerLock = false;
        }
      }.bind(undefined, r);
      document.addEventListener("pointerlockchange", h, false);
      document.addEventListener("mozpointerlockchange", h, false);
      document.addEventListener("webkitpointerlockchange", h, false);
      document.addEventListener("pointerlocklost", h, false);
      document.addEventListener("webkitpointerlocklost", h, false);
      document.addEventListener("mozpointerlocklost", h, false);
      r.fullscreen = t;
      r.pointerLock = i;
      r.bind("mouse-left", "mouse-1");
      r.bind("mouse-right", "mouse-3");
      r.bind("mouse-middle", "mouse-2");
      r._lastTick = p();
      r.startTime = p();
      r.paused = false;
      r.emit("init");
    });
  }, 0);
  return r;
};