var i = {}.toString;
module.exports = function (e) {
  return i.call(e).slice(8, -1);
};