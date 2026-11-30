export default class Environment {
  declare isSinglePlayer: boolean;
  declare isWebRTCSupported: boolean;
  declare isWebGLSupported: boolean;
  declare isMobile: boolean;

  constructor() {
    const searchParams = new URL(String(document.location)).searchParams;
    this.isSinglePlayer = !!searchParams.get("singlePlayer");

    this.isWebRTCSupported = false;
    try {
      new RTCPeerConnection().ondatachannel = function (_event: Event): void {};
      this.isWebRTCSupported = true;
    } catch {
    }

    this.isWebGLSupported = false;
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    if (gl && gl instanceof WebGLRenderingContext) {
      this.isWebGLSupported = true;
    }

    this.isMobile = false;
    if (new RegExp("Android|webOS|iPhone|iPad|BlackBerry|Windows Phone|Opera Mini|IEMobile|Mobile", "i").test(navigator.userAgent)) {
      this.isMobile = true;
    }
  }
}
