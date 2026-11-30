module.exports = function (e) {
  return {
    name: "every",
    state: {
      every: 100,
      callback: null,
      _ct: 0
    },
    onAdd: null,
    onRemove: null,
    system: function (e, t) {
      for (var i = 0; i < t.length; i++) {
        var n = t[i];
        n._ct += e;
        if (n._ct > n.every) {
          n.callback(n.every);
          n._ct -= n.every;
        }
      }
    }
  };
};