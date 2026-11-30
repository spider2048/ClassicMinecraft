module.exports = function (e) {
  var t = BABYLON.MeshBuilder.CreatePlane("crosshair", {
    height: 0.035,
    width: 0.035
  }, scene);
  t.material = e.rendering.makeStandardMaterial("crosshairMat");
  t.material.diffuseTexture = new BABYLON.Texture("assets/textures/crosshair.png", scene);
  t.material.diffuseTexture.wrapU = BABYLON.Constants.TEXTURE_CLAMP_ADDRESSMODE;
  t.material.diffuseTexture.wrapV = BABYLON.Constants.TEXTURE_CLAMP_ADDRESSMODE;
  t.material.emissiveColor = new BABYLON.Color3(1, 1, 1);
  t.material.diffuseTexture.hasAlpha = true;
  t.material.freeze();
  t.position = new BABYLON.Vector3(0, 0, 0.8);
  t.renderingGroupId = 2;
  t.parent = scene.activeCamera;
  t.alwaysSelectAsActiveMesh = true;
  e.rendering.addDynamicMesh(t);
};