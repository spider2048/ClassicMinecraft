var n = require("./496.js");
module.exports = function (e) {
  return function (e) {
    var t = e.rendering.getScene();
    var i = new BABYLON.Texture("assets/textures/grass_dirt.png", t, true, false, BABYLON.Constants.TEXTURE_NEAREST_NEAREST_MIPNEAREST);
    new BABYLON.Texture("assets/textures/grass.png", t, true, false);
    var o = {};
    o.debris = {
      cap: 64,
      g: -10,
      emit: 32,
      rate: 0,
      tex: i,
      alphas: [1, 1],
      colors: [r.White(), r.White()],
      sizes: [1, 1],
      init: function (e) {
        e.position.x = Math.random() * 0.8 - 0.4;
        e.position.y = Math.random() * 0.8 - 0.4;
        e.position.z = Math.random() * 0.8 - 0.4;
        e.velocity.x = Math.random() * 4 - 2;
        e.velocity.y = Math.random() * 4;
        e.velocity.z = Math.random() * 4 - 2;
        e.size = 0.05 + Math.random() * 0.15;
        e.age = Math.random() * 1.5;
        e.lifetime = 2;
      }
    };
    return function (i, a, s) {
      var c = o[i];
      if (c) {
        Math.random();
        Math.random();
        var u = new r(s, s, s);
        var l = new n(c.cap, c.rate, t, u, [0, 1], [0, 1], e);
        l.gravity = c.g;
        l.setAlphaRange(c.alphas[0], c.alphas[1]);
        l.setColorRange(c.colors[0], c.colors[1]);
        l.setSizeRange(c.sizes[0], c.sizes[1]);
        l.initParticle = c.init;
        l.stopOnEmpty = true;
        l.setTexture(a);
        if (c.emit) {
          l.emit(c.emit);
          l.disposeOnEmpty = true;
        }
        e.rendering.addDynamicMesh(l.mesh);
        return l;
      }
    };
  }(e);
};
BABYLON.Vector3;
var r = BABYLON.Color3;