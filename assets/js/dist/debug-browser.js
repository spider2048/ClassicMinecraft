var n = require("./process-browser.js");
function r(e) {
  return (r = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof e;
    }
  })(e);
}
exports.log = function () {
  var e;
  return (typeof console == "undefined" ? "undefined" : r(console)) === "object" && console.log && (e = console).log.apply(e, arguments);
};
exports.formatArgs = function (t) {
  t[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + t[0] + (this.useColors ? "%c " : " ") + "+" + module.exports.humanize(this.diff);
  if (!this.useColors) {
    return;
  }
  var i = "color: " + this.color;
  t.splice(1, 0, i, "color: inherit");
  var n = 0;
  var r = 0;
  t[0].replace(/%[a-zA-Z%]/g, function (e) {
    if (e !== "%%") {
      n++;
      if (e === "%c") {
        r = n;
      }
    }
  });
  t.splice(r, 0, i);
};
exports.save = function (e) {
  try {
    if (e) {
      exports.storage.setItem("debug", e);
    } else {
      exports.storage.removeItem("debug");
    }
  } catch (e) {}
};
exports.load = function () {
  var e;
  try {
    e = exports.storage.getItem("debug");
  } catch (e) {}
  if (!e && n !== undefined && "env" in n) {
    e = n.env.DEBUG;
  }
  return e;
};
exports.useColors = function () {
  if (typeof window != "undefined" && window.process && (window.process.type === "renderer" || window.process.__nwjs)) {
    return true;
  }
  if (typeof navigator != "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/)) {
    return false;
  }
  return typeof document != "undefined" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || typeof window != "undefined" && window.console && (window.console.firebug || window.console.exception && window.console.table) || typeof navigator != "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/) && parseInt(RegExp.$1, 10) >= 31 || typeof navigator != "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
};
exports.storage = function () {
  try {
    return localStorage;
  } catch (e) {}
}();
exports.colors = ["#0000CC", "#0000FF", "#0033CC", "#0033FF", "#0066CC", "#0066FF", "#0099CC", "#0099FF", "#00CC00", "#00CC33", "#00CC66", "#00CC99", "#00CCCC", "#00CCFF", "#3300CC", "#3300FF", "#3333CC", "#3333FF", "#3366CC", "#3366FF", "#3399CC", "#3399FF", "#33CC00", "#33CC33", "#33CC66", "#33CC99", "#33CCCC", "#33CCFF", "#6600CC", "#6600FF", "#6633CC", "#6633FF", "#66CC00", "#66CC33", "#9900CC", "#9900FF", "#9933CC", "#9933FF", "#99CC00", "#99CC33", "#CC0000", "#CC0033", "#CC0066", "#CC0099", "#CC00CC", "#CC00FF", "#CC3300", "#CC3333", "#CC3366", "#CC3399", "#CC33CC", "#CC33FF", "#CC6600", "#CC6633", "#CC9900", "#CC9933", "#CCCC00", "#CCCC33", "#FF0000", "#FF0033", "#FF0066", "#FF0099", "#FF00CC", "#FF00FF", "#FF3300", "#FF3333", "#FF3366", "#FF3399", "#FF33CC", "#FF33FF", "#FF6600", "#FF6633", "#FF9900", "#FF9933", "#FFCC00", "#FFCC33"];
module.exports = require("./debug-common.js")(exports);
module.exports.formatters.j = function (e) {
  try {
    return JSON.stringify(e);
  } catch (e) {
    return "[UnexpectedJSONParseError]: " + e.message;
  }
};