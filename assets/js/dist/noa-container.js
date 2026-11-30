var n = require("./extend-3.0.2.js");
var r = require("./game-shell.js");
var o = require("./events.js").EventEmitter;
function a(e, t) {
  var i;
  t = t || {};
  this._noa = e;
  this.element = t.domElement || ((i = document.createElement("div")).tabindex = 1, i.style.position = "absolute", i.style.left = "0px", i.style.right = "0px", i.style.top = "0px", i.style.bottom = "0px", i.style.height = "100%", i.style.overflow = "hidden", document.body.appendChild(i), document.body.style.overflow = "hidden", document.body.style.height = "100%", i.id = "noa-container", i);
  this.canvas = function (e) {
    var t = e.querySelector("canvas");
    if (!t) {
      (t = document.createElement("canvas")).style.position = "absolute";
      t.style.left = "0px";
      t.style.top = "0px";
      t.style.height = "100%";
      t.style.width = "100%";
      t.id = "noa-canvas";
      e.insertBefore(t, e.firstChild);
    }
    return t;
  }(this.element);
  this._shell = function (e, t) {
    var i = n({
      pointerLock: true,
      preventDefaults: false
    }, t);
    i.element = e;
    var o = r(i);
    o.preventDefaults = i.preventDefaults;
    return o;
  }(this.canvas, t);
  this.hasPointerLock = false;
  this.supportsPointerLock = false;
  this.pointerInGame = false;
  this.windowFocused = document.hasFocus();
  var o = this;
  function a(e) {
    (function (e, t) {
      var i = document.pointerLockElement || document.mozPointerLockElement || document.webkitPointerLockElement;
      if (i) {
        e.hasPointerLock = true;
        e.emit("gainedPointerLock");
      } else {
        e.hasPointerLock = false;
        e.emit("lostPointerLock");
      }
      if (i) {
        e.pointerInGame = true;
      }
    })(o);
  }
  document.addEventListener("pointerlockchange", a, false);
  document.addEventListener("mozpointerlockchange", a, false);
  document.addEventListener("webkitpointerlockchange", a, false);
  (function (e) {
    if ("pointerLockElement" in document || "mozPointerLockElement" in document || "webkitPointerLockElement" in document) {
      e.supportsPointerLock = true;
      document.addEventListener("touchmove", function t(i) {
        e.supportsPointerLock = false;
        document.removeEventListener(i.type, t);
      });
    }
  })(o);
  o.element.addEventListener("mouseenter", function () {
    o.pointerInGame = true;
  });
  o.element.addEventListener("mouseleave", function () {
    o.pointerInGame = false;
  });
  window.addEventListener("focus", function () {
    o.windowFocused = true;
  });
  window.addEventListener("blur", function () {
    o.windowFocused = false;
  });
  this._shell.on("init", function (e) {
    var t = e._noa;
    var i = e._shell;
    i.on("tick", function (e) {
      t.tick(e);
    });
    i.on("render", function (e) {
      t.render(e);
    });
    i.on("resize", t.rendering.resize.bind(t.rendering));
    e.emit("DOMready");
  }.bind(null, this));
}
module.exports = function (e, t) {
  return new a(e, t);
};
a.prototype = Object.create(o.prototype);
a.prototype.appendTo = function (e) {
  this.element.appendChild(e);
};
a.prototype.setPointerLock = function (e) {
  this._shell.pointerLock = !!e;
};