module.exports = function (e, t) {
  function n(e, t, i) {
    var n;
    var r = e.getVerticesData(BABYLON.VertexBuffer.UVKind);
    var o = r.length;
    if (t !== 1) {
      for (n = 0; n < o; n += 2) {
        r[n] *= t;
      }
    }
    if (i !== 1) {
      for (n = 1; n < o; n += 2) {
        r[n] *= i;
      }
    }
    e.setVerticesData(BABYLON.VertexBuffer.UVKind, r);
  }
  var r = e.worldSize * 4;
  var o = e.worldSize * 1 + t * 2;
  var a = BABYLON.MeshBuilder.CreatePlane("bedrock", {
    height: o,
    width: r
  }, scene);
  (u = e.rendering.flatMaterial.clone("bedrockMat")).diffuseTexture = new BABYLON.Texture("assets/textures/bedrock.png", scene, true, true, BABYLON.Texture.NEAREST_SAMPLINGMODE);
  u.diffuseTexture.anisotropicFilteringLevel = 1;
  u.diffuseTexture.uScale = r;
  u.diffuseTexture.vScale = o;
  u.diffuseColor = new BABYLON.Color3(0.6, 0.6, 0.6);
  a.rotation.x = Math.PI / 2;
  a.position = new BABYLON.Vector3(-r * 0.5 - t, e.waterLevel - 1, o * 0.5 - t);
  a.material = u;
  e.rendering.addDynamicMesh(a);
  (c = BABYLON.MeshBuilder.CreatePlane("bedrock", {
    height: o,
    width: r
  }, scene)).position = new BABYLON.Vector3(e.worldSize + r * 0.5 + t, e.waterLevel - 1, o * 0.5 - t);
  c.material = u;
  c.rotation.x = Math.PI / 2;
  e.rendering.addDynamicMesh(c);
  var r = e.worldSize * 9 + t * 2;
  var o = e.worldSize * 4;
  var a = BABYLON.MeshBuilder.CreatePlane("bedrock", {
    height: o,
    width: r
  }, scene);
  (u = e.rendering.flatMaterial.clone("bedrockMat")).diffuseTexture = new BABYLON.Texture("assets/textures/bedrock.png", scene, true, true, BABYLON.Texture.NEAREST_SAMPLINGMODE);
  u.diffuseTexture.anisotropicFilteringLevel = 1;
  u.diffuseTexture.uScale = r;
  u.diffuseTexture.vScale = o;
  u.diffuseColor = new BABYLON.Color3(0.6, 0.6, 0.6);
  a.rotation.x = Math.PI / 2;
  a.position = new BABYLON.Vector3(e.worldSize * 0.5, e.waterLevel - 1, -o * 0.5 - t);
  a.material = u;
  e.rendering.addDynamicMesh(a);
  (c = BABYLON.MeshBuilder.CreatePlane("bedrock", {
    height: o,
    width: r
  }, scene)).position = new BABYLON.Vector3(e.worldSize * 0.5, e.waterLevel - 1, e.worldSize * 1 + o * 0.5 + t);
  c.material = u;
  c.rotation.x = Math.PI / 2;
  e.rendering.addDynamicMesh(c);
  var r = e.worldSize * 4;
  var o = e.worldSize * 1 + t * 2;
  var s = require("./noa-water-dynamic-texture.js")(e);
  var a = BABYLON.MeshBuilder.CreatePlane("water", {
    height: o,
    width: r
  }, scene);
  n(a, r, o);
  (u = e.rendering.flatMaterial.clone("waterMat")).alpha = 0.85;
  u.diffuseTexture = s.texture;
  u.useAlphaFromDiffuseTexture = true;
  u.backFaceCulling = false;
  a.rotation.x = Math.PI / 2;
  a.position = new BABYLON.Vector3(-r * 0.5 - t, e.waterLevel + 1 - 0.07, o * 0.5 - t);
  a.material = u;
  e.rendering.addDynamicMesh(a);
  var c = BABYLON.MeshBuilder.CreatePlane("water", {
    height: o,
    width: r
  }, scene);
  n(c, r, o);
  c.position = new BABYLON.Vector3(e.worldSize + r * 0.5 + t, e.waterLevel + 1 - 0.07, o * 0.5 - t);
  c.material = u;
  c.rotation.x = Math.PI / 2;
  e.rendering.addDynamicMesh(c);
  var u;
  var r = e.worldSize * 9 + t * 2;
  var o = e.worldSize * 4;
  var a = BABYLON.MeshBuilder.CreatePlane("water", {
    height: o,
    width: r
  }, scene);
  n(a, r, o);
  (u = e.rendering.flatMaterial.clone("waterMat")).alpha = 0.85;
  u.diffuseTexture = s.texture;
  u.useAlphaFromDiffuseTexture = true;
  u.diffuseTexture.anisotropicFilteringLevel = 1;
  u.backFaceCulling = false;
  a.rotation.x = Math.PI / 2;
  a.position = new BABYLON.Vector3(e.worldSize * 0.5, e.waterLevel + 1 - 0.07, -o * 0.5 - t);
  a.material = u;
  e.rendering.addDynamicMesh(a);
  var c = BABYLON.MeshBuilder.CreatePlane("water", {
    height: o,
    width: r
  }, scene);
  n(c, r, o);
  c.position = new BABYLON.Vector3(e.worldSize * 0.5, e.waterLevel + 1 - 0.07, e.worldSize * 1 + o * 0.5 + t);
  c.material = u;
  c.rotation.x = Math.PI / 2;
  e.rendering.addDynamicMesh(c);
};