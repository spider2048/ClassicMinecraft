var n = require("./extend-3.0.2.js");
module.exports = function (e, t) {
  return new s(e, t);
};
var r;
var o = {
  texturePath: ""
};
var a = {
  solid: true,
  opaque: true,
  fluidDensity: 1,
  viscosity: 0.5
};
function s(e, t) {
  this.noa = e;
  var i = n({}, o, t);
  this._texturePath = i.texturePath;
  this._blockSolidity = [false];
  this._blockOpacity = [false];
  this._blockIsFluid = [false];
  this._blockMats = [null, null, null, null, null, null];
  this._blockProps = [null];
  this._blockMesh = [null];
  this._blockHandlers = [null];
  this._matIDs = {};
  this._matData = [];
  this._textures = [];
  for (var r = 1; r <= 32; r++) {
    this.registerBlock(r);
  }
  this.registerMaterial("dirt", [0.4, 0.3, 0], null);
  this.registerBlock(1, "dirt");
}
function c(e) {
  this.onLoad = e.onLoad || null;
  this.onUnload = e.onUnload || null;
  this.onSet = e.onSet || null;
  this.onUnset = e.onUnset || null;
  this.onCustomMeshCreate = e.onCustomMeshCreate || null;
}
function u(e, t, i) {
  var n = e._matIDs[t];
  if (n === undefined && i) {
    n = e.registerMaterial(t);
  }
  return n;
}
s.prototype.registerBlock = function (e, t) {
  t = t || {};
  a.solid = !t.fluid;
  a.opaque = !t.fluid;
  var i = n({}, a, t);
  if (e < 1 || e > 255) {
    throw "Invalid block id: " + e;
  }
  if (e > this._blockSolidity.length) {
    console.warn("Probably better to register block IDs in counting order without gaps!");
  }
  this._blockSolidity[e] = !!i.solid;
  this._blockOpacity[e] = !!i.opaque;
  this._blockIsFluid[e] = !!i.fluid;
  this._blockMesh[e] = i.blockMesh || null;
  var r;
  var o = i.material || null;
  if (o) {
    if (typeof o == "string") {
      r = [o, o, o, o, o, o];
    } else if (o.length && o.length == 2) {
      r = [o[1], o[1], o[0], o[0], o[1], o[1]];
    } else if (o.length && o.length == 3) {
      r = [o[2], o[2], o[0], o[1], o[2], o[2]];
    } else {
      if (!o.length || o.length != 6) {
        throw "Invalid material parameter: " + o;
      }
      r = o;
    }
  } else {
    r = [null, null, null, null, null, null];
  }
  for (var s = 0; s < 6; ++s) {
    this._blockMats[e * 6 + s] = u(this, r[s], true);
  }
  this._blockProps[e] = {};
  if (this._blockIsFluid[e]) {
    this._blockProps[e].fluidDensity = i.fluidDensity;
    this._blockProps[e].viscosity = i.viscosity;
  }
  var l = i.onLoad || i.onUnload || i.onSet || i.onUnset || i.onCustomMeshCreate;
  this._blockHandlers[e] = l ? new c(i) : null;
  return e;
};
s.prototype.registerMaterial = function (e, t, i, n) {
  var r = this._matIDs[e] || this._matData.length;
  this._matIDs[e] = r;
  var o = 1;
  if (t && t.length == 4) {
    o = t.pop();
  }
  this._matData[r] = {
    color: t || [1, 1, 1],
    alpha: o,
    texture: i ? this._texturePath + i : "",
    textureAlpha: !!n
  };
  if (i != null) {
    this._textures[r] = new BABYLON.Texture(this._texturePath + i, this.noa.rendering._scene, false, true, BABYLON.Constants.TEXTURE_NEAREST_NEAREST_MIPNEAREST);
  }
  return r;
};
s.prototype.getBlockSolidity = function (e) {
  return this._blockSolidity[e];
};
s.prototype.getBlockOpacity = function (e) {
  return this._blockOpacity[e];
};
s.prototype.getBlockFluidity = function (e) {
  return this._blockIsFluid[e];
};
s.prototype.getBlockProps = function (e) {
  return this._blockProps[e];
};
s.prototype.getBlockFaceMaterialAccessor = function () {
  if (!this._storedBFMAccessor) {
    var e = this._blockMats;
    this._storedBFMAccessor = function (t, i) {
      return e[t * 6 + i];
    };
  }
  return this._storedBFMAccessor;
};
s.prototype.getMaterialColor = function (e) {
  return this._matData[e].color;
};
s.prototype.getTexture = function (e) {
  return this._textures[e];
};
s.prototype.getMaterialVertexColorAccessor = function () {
  if (!r) {
    var e = this._matData;
    r = function (t) {
      if (e[t].texture) {
        return l;
      } else {
        return e[t].color;
      }
    };
  }
  return r;
};
var l = [1, 1, 1];
s.prototype.getMaterialTexture = function (e) {
  return this._matData[e].texture;
};
s.prototype.getMaterialData = function (e) {
  return this._matData[e];
};