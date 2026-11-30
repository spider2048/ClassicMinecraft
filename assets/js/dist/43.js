module.exports = {
  Timer: function (e, t) {
    var i = t || "";
    var n = e || 1;
    var r = [];
    var o = [];
    var a = 0;
    var s = 0;
    var c = 0;
    var u = 0;
    var l = true;
    this.start = function () {
      if (l) {
        r.length = o.length = 0;
        l = false;
      }
      a = s = performance.now();
      c++;
    };
    this.add = function (e) {
      var t = performance.now();
      if (o.indexOf(e) < 0) {
        o.push(e);
      }
      var i = o.indexOf(e);
      r[i] ||= 0;
      r[i] += t - s;
      s = t;
    };
    this.report = function () {
      u += performance.now() - a;
      if (c === n) {
        var e = "  total: " + (u / n).toFixed(2) + "ms (avg, " + n + " runs)";
        console.log(i + ":", o.map(function (e, t) {
          return e + ": " + (r[t] / n).toFixed(2) + "ms    ";
        }).join(""), n > 1 ? e : "");
        l = true;
        c = 0;
        u = 0;
      }
    };
  },
  removeUnorderedListItem: function (e, t) {
    var i = e.indexOf(t);
    if (i < 0) {
      return;
    }
    if (i === e.length - 1) {
      e.pop();
    } else {
      e[i] = e.pop();
    }
  }
};