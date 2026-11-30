module.exports = function (e, t, i) {
  if (e.length === 0) {
    return e;
  } else if (t) {
    if (!i) {
      e.sort(t);
    }
    return function (e, t) {
      var i = 1;
      for (var n = e.length, r = e[0], o = e[0], a = 1; a < n; ++a) {
        o = r;
        if (t(r = e[a], o)) {
          if (a === i) {
            i++;
            continue;
          }
          e[i++] = r;
        }
      }
      e.length = i;
      return e;
    }(e, t);
  } else {
    if (!i) {
      e.sort();
    }
    return function (e) {
      var t = 1;
      for (var i = e.length, n = e[0], r = e[0], o = 1; o < i; ++o, r = n) {
        r = n;
        if ((n = e[o]) !== r) {
          if (o === t) {
            t++;
            continue;
          }
          e[t++] = n;
        }
      }
      e.length = t;
      return e;
    }(e);
  }
};