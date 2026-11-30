module.exports = function (e) {
  var t;
  for (var i = e.length; i--;) {
    if ((t = e.readUInt8(i)) !== 255) {
      t++;
      e.writeUInt8(t, i);
      break;
    }
    e.writeUInt8(0, i);
  }
};