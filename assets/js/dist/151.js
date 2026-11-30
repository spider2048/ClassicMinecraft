module.exports = Math.log1p || function (e) {
  if ((e = +e) > -1e-8 && e < 1e-8) {
    return e - e * e / 2;
  } else {
    return Math.log(1 + e);
  }
};