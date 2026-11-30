var n = require("./howler.js");
var r = n.Howl;
n.Howler;
module.exports = function () {
  return function () {
    var e = "assets/sounds/";
    for (var t = ["grass1", "grass2", "grass3", "grass4", "gravel1", "gravel2", "gravel3", "gravel4", "stone1", "stone2", "stone3", "stone4", "wood1", "wood2", "wood3", "wood4", "calm1", "calm2", "calm3"], i = null, n = {
        grass: {
          file: "grass",
          volume: 0.6,
          pitch: 1
        },
        cloth: {
          file: "grass",
          volume: 0.7,
          pitch: 1.2
        },
        gravel: {
          file: "gravel",
          volume: 1,
          pitch: 1
        },
        stone: {
          file: "stone",
          volume: 1,
          pitch: 1
        },
        metal: {
          file: "stone",
          volume: 1,
          pitch: 2
        },
        wood: {
          file: "wood",
          volume: 1,
          pitch: 1
        }
      }, o = {}, a = 0; a < t.length; a++) {
      var s = new r({
        src: [e + t[a] + ".mp3", e + t[a] + ".ogg"]
      });
      o[t[a]] = s;
    }
    var c = false;
    var u = {
      musicOn: true,
      soundOn: true,
      startMusic: function () {
        var e = 300000 + Math.random() * 900000;
        if (!c) {
          e = Math.random() * 60000;
        }
        c = true;
        setTimeout(function () {
          var e = Math.floor(Math.random() * 3) + 1;
          var t = (i = o["calm" + e]).play();
          var n = 1;
          if (!u.musicOn) {
            n = 0;
          }
          i.volume(n, t);
          i.on("end", function () {
            u.startMusic();
          });
        }, e);
      },
      setMusicVolume: function (e) {
        if (i != null) {
          i.volume(e);
        }
      },
      play: function (e, t, i) {
        if (u.soundOn) {
          var r = Math.floor(Math.random() * 4) + 1;
          var a = n[e];
          var s = o[a.file + r];
          var c = s.play();
          var l = t / (Math.random() * 0.4 + 1) * 0.5;
          s.volume(l, c);
          var h = i / (Math.random() * 0.2 + 0.9);
          s.rate(h, c);
        }
      }
    };
    u.startMusic();
    return u;
  }();
};