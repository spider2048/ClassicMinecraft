module.exports = function (e) {
  var t = {};
  for (var i in e) {
    if (e.hasOwnProperty(i)) {
      t[e[i]] = i;
    }
  }
  return t;
};