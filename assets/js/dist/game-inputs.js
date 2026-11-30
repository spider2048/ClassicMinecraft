var n = require("./vkey.js");
var r = require("./events.js").EventEmitter;
var o = require("./mousewheel-polyfill-2.js");
function a(e, t) {
  this.element = e || document;
  t = t || {};
  this.preventDefaults = !!t.preventDefaults;
  this.stopPropagation = !!t.stopPropagation;
  this.down = new r();
  this.up = new r();
  this.state = {
    active: true,
    dx: 0,
    dy: 0,
    scrollx: 0,
    scrolly: 0,
    scrollz: 0
  };
  this._keybindmap = {};
  this._keyStates = {};
  this._bindPressCounts = {};
  this.initEvents();
}
function s(e, t, i) {
  d(i.keyCode, n[i.keyCode], t, e, i);
}
function c(e, t, i) {
  if (e.state.active) {
    d(-1 - i.button, "<mouse " + (i.button + 1) + ">", t, e, i);
    return false;
  }
}
function u(e, t) {
  var i = t.movementX || t.mozMovementX || 0;
  var n = t.movementY || t.mozMovementY || 0;
  if (t.touches && (i | n) == 0) {
    var r = function (e) {
      var t;
      for (var i = e.changedTouches, n = 0; n < i.length; ++n) {
        if (i[n].identifier == f) {
          t = i[n];
        }
      }
      if (!t) {
        return [0, 0];
      }
      var r = [t.clientX - l, t.clientY - h];
      l = t.clientX;
      h = t.clientY;
      return r;
    }(t);
    i = r[0];
    n = r[1];
  }
  e.state.dx += i;
  e.state.dy += n;
}
module.exports = function (e, t) {
  return new a(e, t);
};
a.prototype.initEvents = function () {
  window.addEventListener("keydown", s.bind(undefined, this, true), false);
  window.addEventListener("keyup", s.bind(undefined, this, false), false);
  this.element.addEventListener("mousedown", c.bind(undefined, this, true), false);
  this.element.addEventListener("mouseup", c.bind(undefined, this, false), false);
  this.element.oncontextmenu = function (e) {
    if (e._keybindmap["<mouse 3>"]) {
      return false;
    }
  }.bind(undefined, this);
  this.element.addEventListener("dragstart", c.bind(undefined, this, false), false);
  this.element.addEventListener("mousemove", u.bind(undefined, this), false);
  this.element.addEventListener("touchmove", u.bind(undefined, this), false);
  this.element.addEventListener("touchstart", function (e, t) {
    var i = t.changedTouches[0];
    l = i.clientX;
    h = i.clientY;
    f = i.identifier;
  }.bind(undefined, this), false);
  o(document, function (e, t) {
    var i = 1;
    switch (t.deltaMode) {
      case 0:
        i = 1;
        break;
      case 1:
        i = 12;
        break;
      case 2:
        i = e.element.clientHeight || window.innerHeight;
    }
    e.state.scrollx += t.deltaX * i;
    e.state.scrolly += t.deltaY * i;
    e.state.scrollz += t.deltaZ * i || 0;
    return false;
  }.bind(undefined, this), false);
};
a.prototype.bind = function (e) {
  for (var t = 1; t < arguments.length; ++t) {
    var i = arguments[t];
    var n = this._keybindmap[i] || [];
    if (n.indexOf(e) == -1) {
      n.push(e);
    }
    this._keybindmap[i] = n;
  }
  this.state[e] = !!this.state[e];
};
a.prototype.unbind = function (e) {
  for (var t in this._keybindmap) {
    var i = this._keybindmap[t];
    var n = i.indexOf(e);
    if (n > -1) {
      i.splice(n, 1);
    }
  }
};
a.prototype.tick = function () {
  this.state.dx = this.state.dy = 0;
};
a.prototype.getBoundKeys = function () {
  var e = [];
  for (var t in this._keybindmap) {
    e.push(t);
  }
  return e;
};
var l = 0;
var h = 0;
var f = null;
function d(e, t, i, n, r) {
  var o = n._keybindmap[t];
  if (o && (n.preventDefaults && r.preventDefault(), n.stopPropagation && r.stopPropagation(), n.state.active)) {
    if (m(n._keyStates[e], i)) {
      for (var a = 0; a < o.length; ++a) {
        p(o[a], i, n, r);
      }
    }
    n._keyStates[e] = i;
  }
}
function p(e, t, i, n) {
  var r = i._bindPressCounts[e] || 0;
  if ((r += t ? 1 : -1) < 0) {
    r = 0;
  }
  i._bindPressCounts[e] = r;
  if (m(i.state[e], r)) {
    (t ? i.down : i.up).emit(e, n);
  }
  i.state[e] = !!r;
}
function m(e, t) {
  if (e) {
    return !t;
  } else {
    return t;
  }
}