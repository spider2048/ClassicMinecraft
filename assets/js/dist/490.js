module.exports = function (e) {
  return {
    name: "smooth-camera",
    state: {
      time: 100.1
    },
    onAdd: null,
    onRemove: null,
    system: function (t, i) {
      for (var n = 0; n < i.length; ++n) {
        var r = i[n];
        r.time -= t;
        if (r.time < 0) {
          e.ents.removeComponentLater(r.__id, "smooth-camera");
        }
      }
    }
  };
};