var n = require("./gl-matrix-vec3.js");
module.exports = function (e, t) {
  t;
  var i = e.rendering.getScene();
  var n = BABYLON.Mesh.CreateDisc("shadow", 0.75, 30, i);
  n.rotation.x = Math.PI / 2;
  n.material = e.rendering.makeStandardMaterial("shadowMat");
  n.material.diffuseColor = BABYLON.Color3.Black();
  n.material.specularColor = BABYLON.Color3.Black();
  n.material.alpha = 0.5;
  n.setEnabled(false);
  i.removeMesh(n);
  return {
    name: "shadow",
    state: {
      mesh: null,
      size: 0.5
    }
  };
};
n.fromValues(0, -1, 0);
n.fromValues(0, 0, 0);
n.fromValues(0, 0, 0);