var i = require("./es6-promise-alias.js");
var n = require("./core-js-global.js");
var r;
function o(e) {
  return (o = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof e;
    }
  })(e);
}
/*!
 *  howler.js v2.0.15
 *  howlerjs.com
 *
 *  (c) 2013-2018, James Simpson of GoldFire Studios
 *  goldfirestudios.com
 *
 *  MIT License
 */
/*!
 *  howler.js v2.0.15
 *  howlerjs.com
 *
 *  (c) 2013-2018, James Simpson of GoldFire Studios
 *  goldfirestudios.com
 *
 *  MIT License
 */
(function () {
  "use strict";

  function o() {
    this.init();
  }
  o.prototype = {
    init: function () {
      var e = this || a;
      e._counter = 1000;
      e._codecs = {};
      e._howls = [];
      e._muted = false;
      e._volume = 1;
      e._canPlayEvent = "canplaythrough";
      e._navigator = typeof window != "undefined" && window.navigator ? window.navigator : null;
      e.masterGain = null;
      e.noAudio = false;
      e.usingWebAudio = true;
      e.autoSuspend = true;
      e.ctx = null;
      e.mobileAutoEnable = true;
      e._setup();
      return e;
    },
    volume: function (e) {
      var t = this || a;
      e = parseFloat(e);
      if (!t.ctx) {
        p();
      }
      if (e !== undefined && e >= 0 && e <= 1) {
        t._volume = e;
        if (t._muted) {
          return t;
        }
        if (t.usingWebAudio) {
          t.masterGain.gain.setValueAtTime(e, a.ctx.currentTime);
        }
        for (var i = 0; i < t._howls.length; i++) {
          if (!t._howls[i]._webAudio) {
            for (var n = t._howls[i]._getSoundIds(), r = 0; r < n.length; r++) {
              var o = t._howls[i]._soundById(n[r]);
              if (o && o._node) {
                o._node.volume = o._volume * e;
              }
            }
          }
        }
        return t;
      }
      return t._volume;
    },
    mute: function (e) {
      var t = this || a;
      if (!t.ctx) {
        p();
      }
      t._muted = e;
      if (t.usingWebAudio) {
        t.masterGain.gain.setValueAtTime(e ? 0 : t._volume, a.ctx.currentTime);
      }
      for (var i = 0; i < t._howls.length; i++) {
        if (!t._howls[i]._webAudio) {
          for (var n = t._howls[i]._getSoundIds(), r = 0; r < n.length; r++) {
            var o = t._howls[i]._soundById(n[r]);
            if (o && o._node) {
              o._node.muted = !!e || o._muted;
            }
          }
        }
      }
      return t;
    },
    unload: function () {
      var e = this || a;
      for (var t = e._howls.length - 1; t >= 0; t--) {
        e._howls[t].unload();
      }
      if (e.usingWebAudio && e.ctx && e.ctx.close !== undefined) {
        e.ctx.close();
        e.ctx = null;
        p();
      }
      return e;
    },
    codecs: function (e) {
      return (this || a)._codecs[e.replace(/^x-/, "")];
    },
    _setup: function () {
      var e = this || a;
      e.state = e.ctx && e.ctx.state || "running";
      e._autoSuspend();
      if (!e.usingWebAudio) {
        if (typeof Audio != "undefined") {
          try {
            if (new Audio().oncanplaythrough === undefined) {
              e._canPlayEvent = "canplay";
            }
          } catch (t) {
            e.noAudio = true;
          }
        } else {
          e.noAudio = true;
        }
      }
      try {
        if (new Audio().muted) {
          e.noAudio = true;
        }
      } catch (e) {}
      if (!e.noAudio) {
        e._setupCodecs();
      }
      return e;
    },
    _setupCodecs: function () {
      var e = this || a;
      var t = null;
      try {
        t = typeof Audio != "undefined" ? new Audio() : null;
      } catch (t) {
        return e;
      }
      if (!t || typeof t.canPlayType != "function") {
        return e;
      }
      var i = t.canPlayType("audio/mpeg;").replace(/^no$/, "");
      var n = e._navigator && e._navigator.userAgent.match(/OPR\/([0-6].)/g);
      var r = n && parseInt(n[0].split("/")[1], 10) < 33;
      e._codecs = {
        mp3: !r && (!!i || !!t.canPlayType("audio/mp3;").replace(/^no$/, "")),
        mpeg: !!i,
        opus: !!t.canPlayType("audio/ogg; codecs=\"opus\"").replace(/^no$/, ""),
        ogg: !!t.canPlayType("audio/ogg; codecs=\"vorbis\"").replace(/^no$/, ""),
        oga: !!t.canPlayType("audio/ogg; codecs=\"vorbis\"").replace(/^no$/, ""),
        wav: !!t.canPlayType("audio/wav; codecs=\"1\"").replace(/^no$/, ""),
        aac: !!t.canPlayType("audio/aac;").replace(/^no$/, ""),
        caf: !!t.canPlayType("audio/x-caf;").replace(/^no$/, ""),
        m4a: !!(t.canPlayType("audio/x-m4a;") || t.canPlayType("audio/m4a;") || t.canPlayType("audio/aac;")).replace(/^no$/, ""),
        mp4: !!(t.canPlayType("audio/x-mp4;") || t.canPlayType("audio/mp4;") || t.canPlayType("audio/aac;")).replace(/^no$/, ""),
        weba: !!t.canPlayType("audio/webm; codecs=\"vorbis\"").replace(/^no$/, ""),
        webm: !!t.canPlayType("audio/webm; codecs=\"vorbis\"").replace(/^no$/, ""),
        dolby: !!t.canPlayType("audio/mp4; codecs=\"ec-3\"").replace(/^no$/, ""),
        flac: !!(t.canPlayType("audio/x-flac;") || t.canPlayType("audio/flac;")).replace(/^no$/, "")
      };
      return e;
    },
    _enableMobileAudio: function () {
      var e = this || a;
      var t = /iPhone|iPad|iPod|Android|BlackBerry|BB10|Silk|Mobi|Chrome/i.test(e._navigator && e._navigator.userAgent);
      if (!e._mobileEnabled && e.ctx && t) {
        e._mobileEnabled = false;
        e.mobileAutoEnable = false;
        if (!e._mobileUnloaded && e.ctx.sampleRate !== 44100) {
          e._mobileUnloaded = true;
          e.unload();
        }
        e._scratchBuffer = e.ctx.createBuffer(1, 1, 22050);
        var i = function t(i) {
          a._autoResume();
          var n = e.ctx.createBufferSource();
          n.buffer = e._scratchBuffer;
          n.connect(e.ctx.destination);
          if (n.start === undefined) {
            n.noteOn(0);
          } else {
            n.start(0);
          }
          if (typeof e.ctx.resume == "function") {
            e.ctx.resume();
          }
          n.onended = function () {
            n.disconnect(0);
            e._mobileEnabled = true;
            document.removeEventListener("touchstart", t, true);
            document.removeEventListener("touchend", t, true);
            document.removeEventListener("click", t, true);
            for (var i = 0; i < e._howls.length; i++) {
              e._howls[i]._emit("unlock");
            }
          };
        };
        document.addEventListener("touchstart", i, true);
        document.addEventListener("touchend", i, true);
        document.addEventListener("click", i, true);
        return e;
      }
    },
    _autoSuspend: function () {
      var e = this;
      if (e.autoSuspend && e.ctx && e.ctx.suspend !== undefined && a.usingWebAudio) {
        for (var t = 0; t < e._howls.length; t++) {
          if (e._howls[t]._webAudio) {
            for (var i = 0; i < e._howls[t]._sounds.length; i++) {
              if (!e._howls[t]._sounds[i]._paused) {
                return e;
              }
            }
          }
        }
        if (e._suspendTimer) {
          clearTimeout(e._suspendTimer);
        }
        e._suspendTimer = setTimeout(function () {
          if (e.autoSuspend) {
            e._suspendTimer = null;
            e.state = "suspending";
            e.ctx.suspend().then(function () {
              e.state = "suspended";
              if (e._resumeAfterSuspend) {
                delete e._resumeAfterSuspend;
                e._autoResume();
              }
            });
          }
        }, 30000);
        return e;
      }
    },
    _autoResume: function () {
      var e = this;
      if (e.ctx && e.ctx.resume !== undefined && a.usingWebAudio) {
        if (e.state === "running" && e._suspendTimer) {
          clearTimeout(e._suspendTimer);
          e._suspendTimer = null;
        } else if (e.state === "suspended") {
          e.ctx.resume().then(function () {
            e.state = "running";
            for (var t = 0; t < e._howls.length; t++) {
              e._howls[t]._emit("resume");
            }
          });
          if (e._suspendTimer) {
            clearTimeout(e._suspendTimer);
            e._suspendTimer = null;
          }
        } else if (e.state === "suspending") {
          e._resumeAfterSuspend = true;
        }
        return e;
      }
    }
  };
  var a = new o();
  function s(e) {
    if (e.src && e.src.length !== 0) {
      this.init(e);
    } else {
      console.error("An array of source files must be passed with any new Howl.");
    }
  }
  s.prototype = {
    init: function (e) {
      var t = this;
      if (!a.ctx) {
        p();
      }
      t._autoplay = e.autoplay || false;
      t._format = typeof e.format != "string" ? e.format : [e.format];
      t._html5 = e.html5 || false;
      t._muted = e.mute || false;
      t._loop = e.loop || false;
      t._pool = e.pool || 5;
      t._preload = typeof e.preload != "boolean" || e.preload;
      t._rate = e.rate || 1;
      t._sprite = e.sprite || {};
      t._src = typeof e.src != "string" ? e.src : [e.src];
      t._volume = e.volume !== undefined ? e.volume : 1;
      t._xhrWithCredentials = e.xhrWithCredentials || false;
      t._duration = 0;
      t._state = "unloaded";
      t._sounds = [];
      t._endTimers = {};
      t._queue = [];
      t._playLock = false;
      t._onend = e.onend ? [{
        fn: e.onend
      }] : [];
      t._onfade = e.onfade ? [{
        fn: e.onfade
      }] : [];
      t._onload = e.onload ? [{
        fn: e.onload
      }] : [];
      t._onloaderror = e.onloaderror ? [{
        fn: e.onloaderror
      }] : [];
      t._onplayerror = e.onplayerror ? [{
        fn: e.onplayerror
      }] : [];
      t._onpause = e.onpause ? [{
        fn: e.onpause
      }] : [];
      t._onplay = e.onplay ? [{
        fn: e.onplay
      }] : [];
      t._onstop = e.onstop ? [{
        fn: e.onstop
      }] : [];
      t._onmute = e.onmute ? [{
        fn: e.onmute
      }] : [];
      t._onvolume = e.onvolume ? [{
        fn: e.onvolume
      }] : [];
      t._onrate = e.onrate ? [{
        fn: e.onrate
      }] : [];
      t._onseek = e.onseek ? [{
        fn: e.onseek
      }] : [];
      t._onunlock = e.onunlock ? [{
        fn: e.onunlock
      }] : [];
      t._onresume = [];
      t._webAudio = a.usingWebAudio && !t._html5;
      if (a.ctx !== undefined && a.ctx && a.mobileAutoEnable) {
        a._enableMobileAudio();
      }
      a._howls.push(t);
      if (t._autoplay) {
        t._queue.push({
          event: "play",
          action: function () {
            t.play();
          }
        });
      }
      if (t._preload) {
        t.load();
      }
      return t;
    },
    load: function () {
      var e = null;
      if (a.noAudio) {
        this._emit("loaderror", null, "No audio support.");
      } else {
        if (typeof this._src == "string") {
          this._src = [this._src];
        }
        for (var t = 0; t < this._src.length; t++) {
          var i;
          var n;
          if (this._format && this._format[t]) {
            i = this._format[t];
          } else {
            if (typeof (n = this._src[t]) != "string") {
              this._emit("loaderror", null, "Non-string found in selected audio sources - ignoring.");
              continue;
            }
            if (!(i = /^data:audio\/([^;,]+);/i.exec(n))) {
              i = /\.([^.]+)$/.exec(n.split("?", 1)[0]);
            }
            i &&= i[1].toLowerCase();
          }
          if (!i) {
            console.warn("No file extension was found. Consider using the \"format\" property or specify an extension.");
          }
          if (i && a.codecs(i)) {
            e = this._src[t];
            break;
          }
        }
        if (e) {
          this._src = e;
          this._state = "loading";
          if (window.location.protocol === "https:" && e.slice(0, 5) === "http:") {
            this._html5 = true;
            this._webAudio = false;
          }
          new c(this);
          if (this._webAudio) {
            l(this);
          }
          return this;
        }
        this._emit("loaderror", null, "No codec support for selected audio sources.");
      }
    },
    play: function (e, t) {
      var n = this;
      var r = null;
      if (typeof e == "number") {
        r = e;
        e = null;
      } else {
        if (typeof e == "string" && n._state === "loaded" && !n._sprite[e]) {
          return null;
        }
        if (e === undefined) {
          e = "__default";
          var o = 0;
          for (var s = 0; s < n._sounds.length; s++) {
            if (n._sounds[s]._paused && !n._sounds[s]._ended) {
              o++;
              r = n._sounds[s]._id;
            }
          }
          if (o === 1) {
            e = null;
          } else {
            r = null;
          }
        }
      }
      var c = r ? n._soundById(r) : n._inactiveSound();
      if (!c) {
        return null;
      }
      if (r && !e) {
        e = c._sprite || "__default";
      }
      if (n._state !== "loaded") {
        c._sprite = e;
        c._ended = false;
        var u = c._id;
        n._queue.push({
          event: "play",
          action: function () {
            n.play(u);
          }
        });
        return u;
      }
      if (r && !c._paused) {
        if (!t) {
          n._loadQueue("play");
        }
        return c._id;
      }
      if (n._webAudio) {
        a._autoResume();
      }
      var l = Math.max(0, c._seek > 0 ? c._seek : n._sprite[e][0] / 1000);
      var h = Math.max(0, (n._sprite[e][0] + n._sprite[e][1]) / 1000 - l);
      var f = h * 1000 / Math.abs(c._rate);
      c._paused = false;
      c._ended = false;
      c._sprite = e;
      c._seek = l;
      c._start = n._sprite[e][0] / 1000;
      c._stop = (n._sprite[e][0] + n._sprite[e][1]) / 1000;
      c._loop = !!c._loop || !!n._sprite[e][2];
      if (!(c._seek >= c._stop)) {
        var d = c._node;
        if (n._webAudio) {
          function p() {
            n._refreshBuffer(c);
            var e = c._muted || n._muted ? 0 : c._volume;
            d.gain.setValueAtTime(e, a.ctx.currentTime);
            c._playStart = a.ctx.currentTime;
            if (d.bufferSource.start === undefined) {
              if (c._loop) {
                d.bufferSource.noteGrainOn(0, l, 86400);
              } else {
                d.bufferSource.noteGrainOn(0, l, h);
              }
            } else if (c._loop) {
              d.bufferSource.start(0, l, 86400);
            } else {
              d.bufferSource.start(0, l, h);
            }
            if (f !== Infinity) {
              n._endTimers[c._id] = setTimeout(n._ended.bind(n, c), f);
            }
            if (!t) {
              setTimeout(function () {
                n._emit("play", c._id);
              }, 0);
            }
          }
          if (a.state === "running") {
            p();
          } else {
            n.once("resume", p);
            n._clearTimer(c._id);
          }
        } else {
          function m() {
            d.currentTime = l;
            d.muted = c._muted || n._muted || a._muted || d.muted;
            d.volume = c._volume * a.volume();
            d.playbackRate = c._rate;
            try {
              var r = d.play();
              if (r && i !== undefined && (r instanceof i || typeof r.then == "function")) {
                n._playLock = true;
                r.then(function () {
                  n._playLock = false;
                  if (!t) {
                    n._emit("play", c._id);
                  }
                }).catch(function () {
                  n._playLock = false;
                  n._emit("playerror", c._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                });
              } else if (!t) {
                n._emit("play", c._id);
              }
              d.playbackRate = c._rate;
              if (d.paused) {
                n._emit("playerror", c._id, "Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");
                return;
              }
              if (e !== "__default" || c._loop) {
                n._endTimers[c._id] = setTimeout(n._ended.bind(n, c), f);
              } else {
                n._endTimers[c._id] = function () {
                  n._ended(c);
                  d.removeEventListener("ended", n._endTimers[c._id], false);
                };
                d.addEventListener("ended", n._endTimers[c._id], false);
              }
            } catch (e) {
              n._emit("playerror", c._id, e);
            }
          }
          var g = window && window.ejecta || !d.readyState && a._navigator.isCocoonJS;
          if (d.readyState >= 3 || g) {
            m();
          } else {
            d.addEventListener(a._canPlayEvent, function e() {
              m();
              d.removeEventListener(a._canPlayEvent, e, false);
            }, false);
            n._clearTimer(c._id);
          }
        }
        return c._id;
      }
      n._ended(c);
    },
    pause: function (e) {
      var t = this;
      if (t._state !== "loaded" || t._playLock) {
        t._queue.push({
          event: "pause",
          action: function () {
            t.pause(e);
          }
        });
        return t;
      }
      for (var i = t._getSoundIds(e), n = 0; n < i.length; n++) {
        t._clearTimer(i[n]);
        var r = t._soundById(i[n]);
        if (r && !r._paused && (r._seek = t.seek(i[n]), r._rateSeek = 0, r._paused = true, t._stopFade(i[n]), r._node)) {
          if (t._webAudio) {
            if (!r._node.bufferSource) {
              continue;
            }
            if (r._node.bufferSource.stop === undefined) {
              r._node.bufferSource.noteOff(0);
            } else {
              r._node.bufferSource.stop(0);
            }
            t._cleanBuffer(r._node);
          } else if (!isNaN(r._node.duration) || r._node.duration === Infinity) {
            r._node.pause();
          }
        }
        if (!arguments[1]) {
          t._emit("pause", r ? r._id : null);
        }
      }
      return t;
    },
    stop: function (e, t) {
      var i = this;
      if (i._state !== "loaded" || i._playLock) {
        i._queue.push({
          event: "stop",
          action: function () {
            i.stop(e);
          }
        });
        return i;
      }
      for (var n = i._getSoundIds(e), r = 0; r < n.length; r++) {
        i._clearTimer(n[r]);
        var o = i._soundById(n[r]);
        if (o) {
          o._seek = o._start || 0;
          o._rateSeek = 0;
          o._paused = true;
          o._ended = true;
          i._stopFade(n[r]);
          if (o._node) {
            if (i._webAudio) {
              if (o._node.bufferSource) {
                if (o._node.bufferSource.stop === undefined) {
                  o._node.bufferSource.noteOff(0);
                } else {
                  o._node.bufferSource.stop(0);
                }
                i._cleanBuffer(o._node);
              }
            } else if (!isNaN(o._node.duration) || o._node.duration === Infinity) {
              o._node.currentTime = o._start || 0;
              o._node.pause();
            }
          }
          if (!t) {
            i._emit("stop", o._id);
          }
        }
      }
      return i;
    },
    mute: function (e, t) {
      var i = this;
      if (i._state !== "loaded" || i._playLock) {
        i._queue.push({
          event: "mute",
          action: function () {
            i.mute(e, t);
          }
        });
        return i;
      }
      if (t === undefined) {
        if (typeof e != "boolean") {
          return i._muted;
        }
        i._muted = e;
      }
      for (var n = i._getSoundIds(t), r = 0; r < n.length; r++) {
        var o = i._soundById(n[r]);
        if (o) {
          o._muted = e;
          if (o._interval) {
            i._stopFade(o._id);
          }
          if (i._webAudio && o._node) {
            o._node.gain.setValueAtTime(e ? 0 : o._volume, a.ctx.currentTime);
          } else if (o._node) {
            o._node.muted = !!a._muted || e;
          }
          i._emit("mute", o._id);
        }
      }
      return i;
    },
    volume: function () {
      var e;
      var t;
      var i;
      var n = this;
      var r = arguments;
      if (r.length === 0) {
        return n._volume;
      }
      if (r.length === 1 || r.length === 2 && r[1] === undefined) {
        if (n._getSoundIds().indexOf(r[0]) >= 0) {
          t = parseInt(r[0], 10);
        } else {
          e = parseFloat(r[0]);
        }
      } else if (r.length >= 2) {
        e = parseFloat(r[0]);
        t = parseInt(r[1], 10);
      }
      if (e === undefined || !(e >= 0) || !(e <= 1)) {
        if (i = t ? n._soundById(t) : n._sounds[0]) {
          return i._volume;
        } else {
          return 0;
        }
      }
      if (n._state !== "loaded" || n._playLock) {
        n._queue.push({
          event: "volume",
          action: function () {
            n.volume.apply(n, r);
          }
        });
        return n;
      }
      if (t === undefined) {
        n._volume = e;
      }
      t = n._getSoundIds(t);
      for (var o = 0; o < t.length; o++) {
        if (i = n._soundById(t[o])) {
          i._volume = e;
          if (!r[2]) {
            n._stopFade(t[o]);
          }
          if (n._webAudio && i._node && !i._muted) {
            i._node.gain.setValueAtTime(e, a.ctx.currentTime);
          } else if (i._node && !i._muted) {
            i._node.volume = e * a.volume();
          }
          n._emit("volume", i._id);
        }
      }
      return n;
    },
    fade: function (e, t, i, n) {
      var r = this;
      if (r._state !== "loaded" || r._playLock) {
        r._queue.push({
          event: "fade",
          action: function () {
            r.fade(e, t, i, n);
          }
        });
        return r;
      }
      r.volume(e, n);
      for (var o = r._getSoundIds(n), s = 0; s < o.length; s++) {
        var c = r._soundById(o[s]);
        if (c) {
          if (!n) {
            r._stopFade(o[s]);
          }
          if (r._webAudio && !c._muted) {
            var u = a.ctx.currentTime;
            var l = u + i / 1000;
            c._volume = e;
            c._node.gain.setValueAtTime(e, u);
            c._node.gain.linearRampToValueAtTime(t, l);
          }
          r._startFadeInterval(c, e, t, i, o[s], n === undefined);
        }
      }
      return r;
    },
    _startFadeInterval: function (e, t, i, n, r, o) {
      var a = this;
      var s = t;
      var c = i - t;
      var u = Math.abs(c / 0.01);
      var l = Math.max(4, u > 0 ? n / u : n);
      var h = Date.now();
      e._fadeTo = i;
      e._interval = setInterval(function () {
        var r = (Date.now() - h) / n;
        h = Date.now();
        s += c * r;
        s = Math.max(0, s);
        s = Math.min(1, s);
        s = Math.round(s * 100) / 100;
        if (a._webAudio) {
          e._volume = s;
        } else {
          a.volume(s, e._id, true);
        }
        if (o) {
          a._volume = s;
        }
        if (i < t && s <= i || i > t && s >= i) {
          clearInterval(e._interval);
          e._interval = null;
          e._fadeTo = null;
          a.volume(i, e._id);
          a._emit("fade", e._id);
        }
      }, l);
    },
    _stopFade: function (e) {
      var t = this._soundById(e);
      if (t && t._interval) {
        if (this._webAudio) {
          t._node.gain.cancelScheduledValues(a.ctx.currentTime);
        }
        clearInterval(t._interval);
        t._interval = null;
        this.volume(t._fadeTo, e);
        t._fadeTo = null;
        this._emit("fade", e);
      }
      return this;
    },
    loop: function () {
      var e;
      var t;
      var i;
      var n = arguments;
      if (n.length === 0) {
        return this._loop;
      }
      if (n.length === 1) {
        if (typeof n[0] != "boolean") {
          return !!(i = this._soundById(parseInt(n[0], 10))) && i._loop;
        }
        e = n[0];
        this._loop = e;
      } else if (n.length === 2) {
        e = n[0];
        t = parseInt(n[1], 10);
      }
      for (var r = this._getSoundIds(t), o = 0; o < r.length; o++) {
        if (i = this._soundById(r[o])) {
          i._loop = e;
          if (this._webAudio && i._node && i._node.bufferSource) {
            i._node.bufferSource.loop = e;
            if (e) {
              i._node.bufferSource.loopStart = i._start || 0;
              i._node.bufferSource.loopEnd = i._stop;
            }
          }
        }
      }
      return this;
    },
    rate: function () {
      var e;
      var t;
      var i;
      var n = this;
      var r = arguments;
      if (r.length === 0) {
        t = n._sounds[0]._id;
      } else if (r.length === 1) {
        if (n._getSoundIds().indexOf(r[0]) >= 0) {
          t = parseInt(r[0], 10);
        } else {
          e = parseFloat(r[0]);
        }
      } else if (r.length === 2) {
        e = parseFloat(r[0]);
        t = parseInt(r[1], 10);
      }
      if (typeof e != "number") {
        if (i = n._soundById(t)) {
          return i._rate;
        } else {
          return n._rate;
        }
      }
      if (n._state !== "loaded" || n._playLock) {
        n._queue.push({
          event: "rate",
          action: function () {
            n.rate.apply(n, r);
          }
        });
        return n;
      }
      if (t === undefined) {
        n._rate = e;
      }
      t = n._getSoundIds(t);
      for (var o = 0; o < t.length; o++) {
        if (i = n._soundById(t[o])) {
          i._rateSeek = n.seek(t[o]);
          i._playStart = n._webAudio ? a.ctx.currentTime : i._playStart;
          i._rate = e;
          if (n._webAudio && i._node && i._node.bufferSource) {
            i._node.bufferSource.playbackRate.setValueAtTime(e, a.ctx.currentTime);
          } else if (i._node) {
            i._node.playbackRate = e;
          }
          var s = n.seek(t[o]);
          var c = ((n._sprite[i._sprite][0] + n._sprite[i._sprite][1]) / 1000 - s) * 1000 / Math.abs(i._rate);
          if (!!n._endTimers[t[o]] || !i._paused) {
            n._clearTimer(t[o]);
            n._endTimers[t[o]] = setTimeout(n._ended.bind(n, i), c);
          }
          n._emit("rate", i._id);
        }
      }
      return n;
    },
    seek: function () {
      var e;
      var t;
      var i = this;
      var n = arguments;
      if (n.length === 0) {
        t = i._sounds[0]._id;
      } else if (n.length === 1) {
        if (i._getSoundIds().indexOf(n[0]) >= 0) {
          t = parseInt(n[0], 10);
        } else if (i._sounds.length) {
          t = i._sounds[0]._id;
          e = parseFloat(n[0]);
        }
      } else if (n.length === 2) {
        e = parseFloat(n[0]);
        t = parseInt(n[1], 10);
      }
      if (t === undefined) {
        return i;
      }
      if (i._state !== "loaded" || i._playLock) {
        i._queue.push({
          event: "seek",
          action: function () {
            i.seek.apply(i, n);
          }
        });
        return i;
      }
      var r = i._soundById(t);
      if (r) {
        if (typeof e != "number" || !(e >= 0)) {
          if (i._webAudio) {
            var o = i.playing(t) ? a.ctx.currentTime - r._playStart : 0;
            var s = r._rateSeek ? r._rateSeek - r._seek : 0;
            return r._seek + (s + o * Math.abs(r._rate));
          }
          return r._node.currentTime;
        }
        var c = i.playing(t);
        if (c) {
          i.pause(t, true);
        }
        r._seek = e;
        r._ended = false;
        i._clearTimer(t);
        if (!i._webAudio && r._node) {
          r._node.currentTime = e;
        }
        function u() {
          i._emit("seek", t);
          if (c) {
            i.play(t, true);
          }
        }
        if (c && !i._webAudio) {
          setTimeout(function e() {
            if (i._playLock) {
              setTimeout(e, 0);
            } else {
              u();
            }
          }, 0);
        } else {
          u();
        }
      }
      return i;
    },
    playing: function (e) {
      if (typeof e == "number") {
        var t = this._soundById(e);
        return !!t && !t._paused;
      }
      for (var i = 0; i < this._sounds.length; i++) {
        if (!this._sounds[i]._paused) {
          return true;
        }
      }
      return false;
    },
    duration: function (e) {
      var t = this._duration;
      var i = this._soundById(e);
      if (i) {
        t = this._sprite[i._sprite][1] / 1000;
      }
      return t;
    },
    state: function () {
      return this._state;
    },
    unload: function () {
      var e = this;
      for (var t = e._sounds, i = 0; i < t.length; i++) {
        if (!t[i]._paused) {
          e.stop(t[i]._id);
        }
        if (!e._webAudio) {
          if (!/MSIE |Trident\//.test(a._navigator && a._navigator.userAgent)) {
            t[i]._node.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
          }
          t[i]._node.removeEventListener("error", t[i]._errorFn, false);
          t[i]._node.removeEventListener(a._canPlayEvent, t[i]._loadFn, false);
        }
        delete t[i]._node;
        e._clearTimer(t[i]._id);
      }
      var n = a._howls.indexOf(e);
      if (n >= 0) {
        a._howls.splice(n, 1);
      }
      var r = true;
      for (i = 0; i < a._howls.length; i++) {
        if (a._howls[i]._src === e._src) {
          r = false;
          break;
        }
      }
      if (u && r) {
        delete u[e._src];
      }
      a.noAudio = false;
      e._state = "unloaded";
      e._sounds = [];
      e = null;
      return null;
    },
    on: function (e, t, i, n) {
      var r = this["_on" + e];
      if (typeof t == "function") {
        r.push(n ? {
          id: i,
          fn: t,
          once: n
        } : {
          id: i,
          fn: t
        });
      }
      return this;
    },
    off: function (e, t, i) {
      var n = this["_on" + e];
      var r = 0;
      if (typeof t == "number") {
        i = t;
        t = null;
      }
      if (t || i) {
        for (r = 0; r < n.length; r++) {
          var o = i === n[r].id;
          if (t === n[r].fn && o || !t && o) {
            n.splice(r, 1);
            break;
          }
        }
      } else if (e) {
        this["_on" + e] = [];
      } else {
        var a = Object.keys(this);
        for (r = 0; r < a.length; r++) {
          if (a[r].indexOf("_on") === 0 && Array.isArray(this[a[r]])) {
            this[a[r]] = [];
          }
        }
      }
      return this;
    },
    once: function (e, t, i) {
      this.on(e, t, i, 1);
      return this;
    },
    _emit: function (e, t, i) {
      var n = this["_on" + e];
      for (var r = n.length - 1; r >= 0; r--) {
        if (!n[r].id || n[r].id === t || e === "load") {
          setTimeout(function (e) {
            e.call(this, t, i);
          }.bind(this, n[r].fn), 0);
          if (n[r].once) {
            this.off(e, n[r].fn, n[r].id);
          }
        }
      }
      this._loadQueue(e);
      return this;
    },
    _loadQueue: function (e) {
      if (this._queue.length > 0) {
        var t = this._queue[0];
        if (t.event === e) {
          this._queue.shift();
          this._loadQueue();
        }
        if (!e) {
          t.action();
        }
      }
      return this;
    },
    _ended: function (e) {
      var t = e._sprite;
      if (!this._webAudio && e._node && !e._node.paused && !e._node.ended && e._node.currentTime < e._stop) {
        setTimeout(this._ended.bind(this, e), 100);
        return this;
      }
      var i = !!e._loop || !!this._sprite[t][2];
      this._emit("end", e._id);
      if (!this._webAudio && i) {
        this.stop(e._id, true).play(e._id);
      }
      if (this._webAudio && i) {
        this._emit("play", e._id);
        e._seek = e._start || 0;
        e._rateSeek = 0;
        e._playStart = a.ctx.currentTime;
        var n = (e._stop - e._start) * 1000 / Math.abs(e._rate);
        this._endTimers[e._id] = setTimeout(this._ended.bind(this, e), n);
      }
      if (this._webAudio && !i) {
        e._paused = true;
        e._ended = true;
        e._seek = e._start || 0;
        e._rateSeek = 0;
        this._clearTimer(e._id);
        this._cleanBuffer(e._node);
        a._autoSuspend();
      }
      if (!this._webAudio && !i) {
        this.stop(e._id, true);
      }
      return this;
    },
    _clearTimer: function (e) {
      if (this._endTimers[e]) {
        if (typeof this._endTimers[e] != "function") {
          clearTimeout(this._endTimers[e]);
        } else {
          var t = this._soundById(e);
          if (t && t._node) {
            t._node.removeEventListener("ended", this._endTimers[e], false);
          }
        }
        delete this._endTimers[e];
      }
      return this;
    },
    _soundById: function (e) {
      for (var t = 0; t < this._sounds.length; t++) {
        if (e === this._sounds[t]._id) {
          return this._sounds[t];
        }
      }
      return null;
    },
    _inactiveSound: function () {
      this._drain();
      for (var e = 0; e < this._sounds.length; e++) {
        if (this._sounds[e]._ended) {
          return this._sounds[e].reset();
        }
      }
      return new c(this);
    },
    _drain: function () {
      var e = this._pool;
      var t = 0;
      var i = 0;
      if (!(this._sounds.length < e)) {
        for (i = 0; i < this._sounds.length; i++) {
          if (this._sounds[i]._ended) {
            t++;
          }
        }
        for (i = this._sounds.length - 1; i >= 0; i--) {
          if (t <= e) {
            return;
          }
          if (this._sounds[i]._ended) {
            if (this._webAudio && this._sounds[i]._node) {
              this._sounds[i]._node.disconnect(0);
            }
            this._sounds.splice(i, 1);
            t--;
          }
        }
      }
    },
    _getSoundIds: function (e) {
      if (e === undefined) {
        var t = [];
        for (var i = 0; i < this._sounds.length; i++) {
          t.push(this._sounds[i]._id);
        }
        return t;
      }
      return [e];
    },
    _refreshBuffer: function (e) {
      e._node.bufferSource = a.ctx.createBufferSource();
      e._node.bufferSource.buffer = u[this._src];
      if (e._panner) {
        e._node.bufferSource.connect(e._panner);
      } else {
        e._node.bufferSource.connect(e._node);
      }
      e._node.bufferSource.loop = e._loop;
      if (e._loop) {
        e._node.bufferSource.loopStart = e._start || 0;
        e._node.bufferSource.loopEnd = e._stop || 0;
      }
      e._node.bufferSource.playbackRate.setValueAtTime(e._rate, a.ctx.currentTime);
      return this;
    },
    _cleanBuffer: function (e) {
      if (a._scratchBuffer && e.bufferSource) {
        e.bufferSource.onended = null;
        e.bufferSource.disconnect(0);
        try {
          e.bufferSource.buffer = a._scratchBuffer;
        } catch (e) {}
      }
      e.bufferSource = null;
      return this;
    }
  };
  function c(e) {
    this._parent = e;
    this.init();
  }
  c.prototype = {
    init: function () {
      var e = this._parent;
      this._muted = e._muted;
      this._loop = e._loop;
      this._volume = e._volume;
      this._rate = e._rate;
      this._seek = 0;
      this._paused = true;
      this._ended = true;
      this._sprite = "__default";
      this._id = ++a._counter;
      e._sounds.push(this);
      this.create();
      return this;
    },
    create: function () {
      var e = this._parent;
      var t = a._muted || this._muted || this._parent._muted ? 0 : this._volume;
      if (e._webAudio) {
        this._node = a.ctx.createGain === undefined ? a.ctx.createGainNode() : a.ctx.createGain();
        this._node.gain.setValueAtTime(t, a.ctx.currentTime);
        this._node.paused = true;
        this._node.connect(a.masterGain);
      } else {
        this._node = new Audio();
        this._errorFn = this._errorListener.bind(this);
        this._node.addEventListener("error", this._errorFn, false);
        this._loadFn = this._loadListener.bind(this);
        this._node.addEventListener(a._canPlayEvent, this._loadFn, false);
        this._node.src = e._src;
        this._node.preload = "auto";
        this._node.volume = t * a.volume();
        this._node.load();
      }
      return this;
    },
    reset: function () {
      var e = this._parent;
      this._muted = e._muted;
      this._loop = e._loop;
      this._volume = e._volume;
      this._rate = e._rate;
      this._seek = 0;
      this._rateSeek = 0;
      this._paused = true;
      this._ended = true;
      this._sprite = "__default";
      this._id = ++a._counter;
      return this;
    },
    _errorListener: function () {
      this._parent._emit("loaderror", this._id, this._node.error ? this._node.error.code : 0);
      this._node.removeEventListener("error", this._errorFn, false);
    },
    _loadListener: function () {
      var e = this._parent;
      e._duration = Math.ceil(this._node.duration * 10) / 10;
      if (Object.keys(e._sprite).length === 0) {
        e._sprite = {
          __default: [0, e._duration * 1000]
        };
      }
      if (e._state !== "loaded") {
        e._state = "loaded";
        e._emit("load");
        e._loadQueue();
      }
      this._node.removeEventListener(a._canPlayEvent, this._loadFn, false);
    }
  };
  var u = {};
  function l(e) {
    var t = e._src;
    if (u[t]) {
      e._duration = u[t].duration;
      d(e);
      return;
    }
    if (/^data:[^;]+;base64,/.test(t)) {
      for (var i = atob(t.split(",")[1]), n = new Uint8Array(i.length), r = 0; r < i.length; ++r) {
        n[r] = i.charCodeAt(r);
      }
      f(n.buffer, e);
    } else {
      var o = new XMLHttpRequest();
      o.open("GET", t, true);
      o.withCredentials = e._xhrWithCredentials;
      o.responseType = "arraybuffer";
      o.onload = function () {
        var t = (o.status + "")[0];
        if (t === "0" || t === "2" || t === "3") {
          f(o.response, e);
        } else {
          e._emit("loaderror", null, "Failed loading audio file with status: " + o.status + ".");
        }
      };
      o.onerror = function () {
        if (e._webAudio) {
          e._html5 = true;
          e._webAudio = false;
          e._sounds = [];
          delete u[t];
          e.load();
        }
      };
      h(o);
    }
  }
  function h(e) {
    try {
      e.send();
    } catch (t) {
      e.onerror();
    }
  }
  function f(e, t) {
    function n() {
      t._emit("loaderror", null, "Decoding audio data failed.");
    }
    function r(e) {
      if (e && t._sounds.length > 0) {
        u[t._src] = e;
        d(t, e);
      } else {
        n();
      }
    }
    if (i !== undefined && a.ctx.decodeAudioData.length === 1) {
      a.ctx.decodeAudioData(e).then(r).catch(n);
    } else {
      a.ctx.decodeAudioData(e, r, n);
    }
  }
  function d(e, t) {
    if (t && !e._duration) {
      e._duration = t.duration;
    }
    if (Object.keys(e._sprite).length === 0) {
      e._sprite = {
        __default: [0, e._duration * 1000]
      };
    }
    if (e._state !== "loaded") {
      e._state = "loaded";
      e._emit("load");
      e._loadQueue();
    }
  }
  function p() {
    try {
      if (typeof AudioContext != "undefined") {
        a.ctx = new AudioContext();
      } else if (typeof webkitAudioContext != "undefined") {
        a.ctx = new webkitAudioContext();
      } else {
        a.usingWebAudio = false;
      }
    } catch (e) {
      a.usingWebAudio = false;
    }
    var e = /iP(hone|od|ad)/.test(a._navigator && a._navigator.platform);
    var t = a._navigator && a._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/);
    var i = t ? parseInt(t[1], 10) : null;
    if (e && i && i < 9) {
      var n = /safari/.test(a._navigator && a._navigator.userAgent.toLowerCase());
      if (a._navigator && a._navigator.standalone && !n || a._navigator && !a._navigator.standalone && !n) {
        a.usingWebAudio = false;
      }
    }
    if (a.usingWebAudio) {
      a.masterGain = a.ctx.createGain === undefined ? a.ctx.createGainNode() : a.ctx.createGain();
      a.masterGain.gain.setValueAtTime(a._muted ? 0 : 1, a.ctx.currentTime);
      a.masterGain.connect(a.ctx.destination);
    }
    a._setup();
  }
  if ((r = function () {
    return {
      Howler: a,
      Howl: s
    };
  }.apply(exports, [])) !== undefined) {
    module.exports = r;
  }
  exports.Howler = a;
  exports.Howl = s;
  if (typeof window != "undefined") {
    window.HowlerGlobal = o;
    window.Howler = a;
    window.Howl = s;
    window.Sound = c;
  } else if (n !== undefined) {
    n.HowlerGlobal = o;
    n.Howler = a;
    n.Howl = s;
    n.Sound = c;
  }
})();
/*!
 *  Spatial Plugin - Adds support for stereo and 3D audio where Web Audio is supported.
 *  
 *  howler.js v2.0.15
 *  howlerjs.com
 *
 *  (c) 2013-2018, James Simpson of GoldFire Studios
 *  goldfirestudios.com
 *
 *  MIT License
 */
(function () {
  "use strict";

  var e;
  HowlerGlobal.prototype._pos = [0, 0, 0];
  HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0];
  HowlerGlobal.prototype.stereo = function (e) {
    if (!this.ctx || !this.ctx.listener) {
      return this;
    }
    for (var t = this._howls.length - 1; t >= 0; t--) {
      this._howls[t].stereo(e);
    }
    return this;
  };
  HowlerGlobal.prototype.pos = function (e, t, i) {
    if (this.ctx && this.ctx.listener) {
      t = typeof t != "number" ? this._pos[1] : t;
      i = typeof i != "number" ? this._pos[2] : i;
      if (typeof e != "number") {
        return this._pos;
      } else {
        this._pos = [e, t, i];
        if (this.ctx.listener.positionX !== undefined) {
          this.ctx.listener.positionX.setTargetAtTime(this._pos[0], Howler.ctx.currentTime, 0.1);
          this.ctx.listener.positionY.setTargetAtTime(this._pos[1], Howler.ctx.currentTime, 0.1);
          this.ctx.listener.positionZ.setTargetAtTime(this._pos[2], Howler.ctx.currentTime, 0.1);
        } else {
          this.ctx.listener.setPosition(this._pos[0], this._pos[1], this._pos[2]);
        }
        return this;
      }
    } else {
      return this;
    }
  };
  HowlerGlobal.prototype.orientation = function (e, t, i, n, r, o) {
    if (!this.ctx || !this.ctx.listener) {
      return this;
    }
    var a = this._orientation;
    t = typeof t != "number" ? a[1] : t;
    i = typeof i != "number" ? a[2] : i;
    n = typeof n != "number" ? a[3] : n;
    r = typeof r != "number" ? a[4] : r;
    o = typeof o != "number" ? a[5] : o;
    if (typeof e != "number") {
      return a;
    } else {
      this._orientation = [e, t, i, n, r, o];
      if (this.ctx.listener.forwardX !== undefined) {
        this.ctx.listener.forwardX.setTargetAtTime(e, Howler.ctx.currentTime, 0.1);
        this.ctx.listener.forwardY.setTargetAtTime(t, Howler.ctx.currentTime, 0.1);
        this.ctx.listener.forwardZ.setTargetAtTime(i, Howler.ctx.currentTime, 0.1);
        this.ctx.listener.upX.setTargetAtTime(e, Howler.ctx.currentTime, 0.1);
        this.ctx.listener.upY.setTargetAtTime(t, Howler.ctx.currentTime, 0.1);
        this.ctx.listener.upZ.setTargetAtTime(i, Howler.ctx.currentTime, 0.1);
      } else {
        this.ctx.listener.setOrientation(e, t, i, n, r, o);
      }
      return this;
    }
  };
  Howl.prototype.init = (e = Howl.prototype.init, function (t) {
    this._orientation = t.orientation || [1, 0, 0];
    this._stereo = t.stereo || null;
    this._pos = t.pos || null;
    this._pannerAttr = {
      coneInnerAngle: t.coneInnerAngle !== undefined ? t.coneInnerAngle : 360,
      coneOuterAngle: t.coneOuterAngle !== undefined ? t.coneOuterAngle : 360,
      coneOuterGain: t.coneOuterGain !== undefined ? t.coneOuterGain : 0,
      distanceModel: t.distanceModel !== undefined ? t.distanceModel : "inverse",
      maxDistance: t.maxDistance !== undefined ? t.maxDistance : 10000,
      panningModel: t.panningModel !== undefined ? t.panningModel : "HRTF",
      refDistance: t.refDistance !== undefined ? t.refDistance : 1,
      rolloffFactor: t.rolloffFactor !== undefined ? t.rolloffFactor : 1
    };
    this._onstereo = t.onstereo ? [{
      fn: t.onstereo
    }] : [];
    this._onpos = t.onpos ? [{
      fn: t.onpos
    }] : [];
    this._onorientation = t.onorientation ? [{
      fn: t.onorientation
    }] : [];
    return e.call(this, t);
  });
  Howl.prototype.stereo = function (e, i) {
    var n = this;
    if (!n._webAudio) {
      return n;
    }
    if (n._state !== "loaded") {
      n._queue.push({
        event: "stereo",
        action: function () {
          n.stereo(e, i);
        }
      });
      return n;
    }
    var r = Howler.ctx.createStereoPanner === undefined ? "spatial" : "stereo";
    if (i === undefined) {
      if (typeof e != "number") {
        return n._stereo;
      }
      n._stereo = e;
      n._pos = [e, 0, 0];
    }
    for (var o = n._getSoundIds(i), a = 0; a < o.length; a++) {
      var s = n._soundById(o[a]);
      if (s) {
        if (typeof e != "number") {
          return s._stereo;
        }
        s._stereo = e;
        s._pos = [e, 0, 0];
        if (s._node) {
          s._pannerAttr.panningModel = "equalpower";
          if (!s._panner || !s._panner.pan) {
            t(s, r);
          }
          if (r === "spatial") {
            if (s._panner.positionX !== undefined) {
              s._panner.positionX.setValueAtTime(e, Howler.ctx.currentTime);
              s._panner.positionY.setValueAtTime(0, Howler.ctx.currentTime);
              s._panner.positionZ.setValueAtTime(0, Howler.ctx.currentTime);
            } else {
              s._panner.setPosition(e, 0, 0);
            }
          } else {
            s._panner.pan.setValueAtTime(e, Howler.ctx.currentTime);
          }
        }
        n._emit("stereo", s._id);
      }
    }
    return n;
  };
  Howl.prototype.pos = function (e, i, n, r) {
    var o = this;
    if (!o._webAudio) {
      return o;
    }
    if (o._state !== "loaded") {
      o._queue.push({
        event: "pos",
        action: function () {
          o.pos(e, i, n, r);
        }
      });
      return o;
    }
    i = typeof i != "number" ? 0 : i;
    n = typeof n != "number" ? -0.5 : n;
    if (r === undefined) {
      if (typeof e != "number") {
        return o._pos;
      }
      o._pos = [e, i, n];
    }
    for (var a = o._getSoundIds(r), s = 0; s < a.length; s++) {
      var c = o._soundById(a[s]);
      if (c) {
        if (typeof e != "number") {
          return c._pos;
        }
        c._pos = [e, i, n];
        if (c._node) {
          if (!c._panner || !!c._panner.pan) {
            t(c, "spatial");
          }
          if (c._panner.positionX !== undefined) {
            c._panner.positionX.setValueAtTime(e, Howler.ctx.currentTime);
            c._panner.positionY.setValueAtTime(i, Howler.ctx.currentTime);
            c._panner.positionZ.setValueAtTime(n, Howler.ctx.currentTime);
          } else {
            c._panner.setOrientation(e, i, n);
          }
        }
        o._emit("pos", c._id);
      }
    }
    return o;
  };
  Howl.prototype.orientation = function (e, i, n, r) {
    var o = this;
    if (!o._webAudio) {
      return o;
    }
    if (o._state !== "loaded") {
      o._queue.push({
        event: "orientation",
        action: function () {
          o.orientation(e, i, n, r);
        }
      });
      return o;
    }
    i = typeof i != "number" ? o._orientation[1] : i;
    n = typeof n != "number" ? o._orientation[2] : n;
    if (r === undefined) {
      if (typeof e != "number") {
        return o._orientation;
      }
      o._orientation = [e, i, n];
    }
    for (var a = o._getSoundIds(r), s = 0; s < a.length; s++) {
      var c = o._soundById(a[s]);
      if (c) {
        if (typeof e != "number") {
          return c._orientation;
        }
        c._orientation = [e, i, n];
        if (c._node) {
          if (!c._panner) {
            c._pos ||= o._pos || [0, 0, -0.5];
            t(c, "spatial");
          }
          if (c._panner.orientationX !== undefined) {
            c._panner.orientationX.setValueAtTime(e, Howler.ctx.currentTime);
            c._panner.orientationY.setValueAtTime(i, Howler.ctx.currentTime);
            c._panner.orientationZ.setValueAtTime(n, Howler.ctx.currentTime);
          } else {
            c._panner.setOrientation(e, i, n);
          }
        }
        o._emit("orientation", c._id);
      }
    }
    return o;
  };
  Howl.prototype.pannerAttr = function () {
    var e;
    var i;
    var n;
    var r = arguments;
    if (!this._webAudio) {
      return this;
    }
    if (r.length === 0) {
      return this._pannerAttr;
    }
    if (r.length === 1) {
      if (o(r[0]) !== "object") {
        if (n = this._soundById(parseInt(r[0], 10))) {
          return n._pannerAttr;
        } else {
          return this._pannerAttr;
        }
      }
      e = r[0];
      if (i === undefined) {
        e.pannerAttr ||= {
          coneInnerAngle: e.coneInnerAngle,
          coneOuterAngle: e.coneOuterAngle,
          coneOuterGain: e.coneOuterGain,
          distanceModel: e.distanceModel,
          maxDistance: e.maxDistance,
          refDistance: e.refDistance,
          rolloffFactor: e.rolloffFactor,
          panningModel: e.panningModel
        };
        this._pannerAttr = {
          coneInnerAngle: e.pannerAttr.coneInnerAngle !== undefined ? e.pannerAttr.coneInnerAngle : this._coneInnerAngle,
          coneOuterAngle: e.pannerAttr.coneOuterAngle !== undefined ? e.pannerAttr.coneOuterAngle : this._coneOuterAngle,
          coneOuterGain: e.pannerAttr.coneOuterGain !== undefined ? e.pannerAttr.coneOuterGain : this._coneOuterGain,
          distanceModel: e.pannerAttr.distanceModel !== undefined ? e.pannerAttr.distanceModel : this._distanceModel,
          maxDistance: e.pannerAttr.maxDistance !== undefined ? e.pannerAttr.maxDistance : this._maxDistance,
          refDistance: e.pannerAttr.refDistance !== undefined ? e.pannerAttr.refDistance : this._refDistance,
          rolloffFactor: e.pannerAttr.rolloffFactor !== undefined ? e.pannerAttr.rolloffFactor : this._rolloffFactor,
          panningModel: e.pannerAttr.panningModel !== undefined ? e.pannerAttr.panningModel : this._panningModel
        };
      }
    } else if (r.length === 2) {
      e = r[0];
      i = parseInt(r[1], 10);
    }
    for (var a = this._getSoundIds(i), s = 0; s < a.length; s++) {
      if (n = this._soundById(a[s])) {
        var c = n._pannerAttr;
        c = {
          coneInnerAngle: e.coneInnerAngle !== undefined ? e.coneInnerAngle : c.coneInnerAngle,
          coneOuterAngle: e.coneOuterAngle !== undefined ? e.coneOuterAngle : c.coneOuterAngle,
          coneOuterGain: e.coneOuterGain !== undefined ? e.coneOuterGain : c.coneOuterGain,
          distanceModel: e.distanceModel !== undefined ? e.distanceModel : c.distanceModel,
          maxDistance: e.maxDistance !== undefined ? e.maxDistance : c.maxDistance,
          refDistance: e.refDistance !== undefined ? e.refDistance : c.refDistance,
          rolloffFactor: e.rolloffFactor !== undefined ? e.rolloffFactor : c.rolloffFactor,
          panningModel: e.panningModel !== undefined ? e.panningModel : c.panningModel
        };
        var u = n._panner;
        if (u) {
          u.coneInnerAngle = c.coneInnerAngle;
          u.coneOuterAngle = c.coneOuterAngle;
          u.coneOuterGain = c.coneOuterGain;
          u.distanceModel = c.distanceModel;
          u.maxDistance = c.maxDistance;
          u.refDistance = c.refDistance;
          u.rolloffFactor = c.rolloffFactor;
          u.panningModel = c.panningModel;
        } else {
          n._pos ||= this._pos || [0, 0, -0.5];
          t(n, "spatial");
        }
      }
    }
    return this;
  };
  Sound.prototype.init = function (e) {
    return function () {
      var t = this._parent;
      this._orientation = t._orientation;
      this._stereo = t._stereo;
      this._pos = t._pos;
      this._pannerAttr = t._pannerAttr;
      e.call(this);
      if (this._stereo) {
        t.stereo(this._stereo);
      } else if (this._pos) {
        t.pos(this._pos[0], this._pos[1], this._pos[2], this._id);
      }
    };
  }(Sound.prototype.init);
  Sound.prototype.reset = function (e) {
    return function () {
      var t = this._parent;
      this._orientation = t._orientation;
      this._stereo = t._stereo;
      this._pos = t._pos;
      this._pannerAttr = t._pannerAttr;
      if (this._stereo) {
        t.stereo(this._stereo);
      } else if (this._pos) {
        t.pos(this._pos[0], this._pos[1], this._pos[2], this._id);
      } else if (this._panner) {
        this._panner.disconnect(0);
        this._panner = undefined;
        t._refreshBuffer(this);
      }
      return e.call(this);
    };
  }(Sound.prototype.reset);
  function t(e, t) {
    if ((t = t || "spatial") === "spatial") {
      e._panner = Howler.ctx.createPanner();
      e._panner.coneInnerAngle = e._pannerAttr.coneInnerAngle;
      e._panner.coneOuterAngle = e._pannerAttr.coneOuterAngle;
      e._panner.coneOuterGain = e._pannerAttr.coneOuterGain;
      e._panner.distanceModel = e._pannerAttr.distanceModel;
      e._panner.maxDistance = e._pannerAttr.maxDistance;
      e._panner.refDistance = e._pannerAttr.refDistance;
      e._panner.rolloffFactor = e._pannerAttr.rolloffFactor;
      e._panner.panningModel = e._pannerAttr.panningModel;
      if (e._panner.positionX !== undefined) {
        e._panner.positionX.setValueAtTime(e._pos[0], Howler.ctx.currentTime);
        e._panner.positionY.setValueAtTime(e._pos[1], Howler.ctx.currentTime);
        e._panner.positionZ.setValueAtTime(e._pos[2], Howler.ctx.currentTime);
      } else {
        e._panner.setPosition(e._pos[0], e._pos[1], e._pos[2]);
      }
      if (e._panner.orientationX !== undefined) {
        e._panner.orientationX.setValueAtTime(e._orientation[0], Howler.ctx.currentTime);
        e._panner.orientationY.setValueAtTime(e._orientation[1], Howler.ctx.currentTime);
        e._panner.orientationZ.setValueAtTime(e._orientation[2], Howler.ctx.currentTime);
      } else {
        e._panner.setOrientation(e._orientation[0], e._orientation[1], e._orientation[2]);
      }
    } else {
      e._panner = Howler.ctx.createStereoPanner();
      e._panner.pan.setValueAtTime(e._stereo, Howler.ctx.currentTime);
    }
    e._panner.connect(e._node);
    if (!e._paused) {
      e._parent.pause(e._id, true).play(e._id, true);
    }
  }
})();