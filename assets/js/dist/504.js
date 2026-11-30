module.exports = function (e) {
  var t = e.rendering.getScene();
  var i = BABYLON.MeshBuilder.CreatePlane("plane", {
    height: 2000,
    width: 2000
  }, t);
  i.material = e.rendering.makeStandardMaterial("cloudMat");
  i.material.diffuseTexture = new BABYLON.Texture("assets/textures/clouds.png", t, true, true, BABYLON.Texture.NEAREST_SAMPLINGMODE);
  i.material.diffuseTexture.anisotropicFilteringLevel = 8;
  i.material.emissiveColor = new BABYLON.Color3(1, 1, 1);
  i.material.backFaceCulling = false;
  i.material.disableLighting = true;
  i.rotation.x = -Math.PI / 2;
  i.position = new BABYLON.Vector3(0, 68, 0);
  e.rendering.addDynamicMesh(i);
  return i;
};