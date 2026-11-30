var i = Math.expm1;
module.exports = !i || i(10) > 22025.465794806718 || i(10) < 22025.465794806718 || i(-2e-17) != -2e-17 ? function (e) {
  if ((e = +e) == 0) {
    return e;
  } else if (e > -0.000001 && e < 0.000001) {
    return e + e * e / 2;
  } else {
    return Math.exp(e) - 1;
  }
} : i;