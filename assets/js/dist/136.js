exports.default = function () {
  var e = new URL(document.location).searchParams;
  this.isSinglePlayer = !!e.get("singlePlayer");
  this.isWebRTCSupported = false;
  try {
    new RTCPeerConnection().ondatachannel = function (e) {};
    this.isWebRTCSupported = true;
  } catch (e) {}
  this.isWebGLSupported = false;
  var t = document.createElement("canvas");
  var i = t.getContext("webgl") || t.getContext("experimental-webgl");
  if (i && i instanceof WebGLRenderingContext) {
    this.isWebGLSupported = true;
  }
  this.isMobile = false;
  if (new RegExp("Android|webOS|iPhone|iPad|BlackBerry|Windows Phone|Opera Mini|IEMobile|Mobile", "i").test(navigator.userAgent)) {
    this.isMobile = true;
  }
};