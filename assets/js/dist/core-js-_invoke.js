module.exports = function (e, t, i) {
  var n = i === undefined;
  switch (t.length) {
    case 0:
      if (n) {
        return e();
      } else {
        return e.call(i);
      }
    case 1:
      if (n) {
        return e(t[0]);
      } else {
        return e.call(i, t[0]);
      }
    case 2:
      if (n) {
        return e(t[0], t[1]);
      } else {
        return e.call(i, t[0], t[1]);
      }
    case 3:
      if (n) {
        return e(t[0], t[1], t[2]);
      } else {
        return e.call(i, t[0], t[1], t[2]);
      }
    case 4:
      if (n) {
        return e(t[0], t[1], t[2], t[3]);
      } else {
        return e.call(i, t[0], t[1], t[2], t[3]);
      }
  }
  return e.apply(i, t);
};