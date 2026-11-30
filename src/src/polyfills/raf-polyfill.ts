type FrameRequestProvider = (callback: FrameRequestCallback) => number
type FrameCancelProvider = (handle: number) => void

type PrefixedWindow = Window &
  typeof globalThis & {
    msRequestAnimationFrame?: FrameRequestProvider
    mozRequestAnimationFrame?: FrameRequestProvider
    webkitRequestAnimationFrame?: FrameRequestProvider
    oRequestAnimationFrame?: FrameRequestProvider
    msCancelAnimationFrame?: FrameCancelProvider
    mozCancelAnimationFrame?: FrameCancelProvider
    webkitCancelAnimationFrame?: FrameCancelProvider
    oCancelAnimationFrame?: FrameCancelProvider
    msCancelRequestAnimationFrame?: FrameCancelProvider
    mozCancelRequestAnimationFrame?: FrameCancelProvider
    webkitCancelRequestAnimationFrame?: FrameCancelProvider
    oCancelRequestAnimationFrame?: FrameCancelProvider
  }

const PREFIXES = ['ms', 'moz', 'webkit', 'o'] as const

export function installRequestAnimationFramePolyfill(
  target: Window & typeof globalThis = window,
): void {
  const scoped = target as PrefixedWindow
  let currentRequest = scoped.requestAnimationFrame as FrameRequestProvider | undefined
  let currentCancel = scoped.cancelAnimationFrame as FrameCancelProvider | undefined

  for (const prefix of PREFIXES) {
    if (currentRequest) {
      break
    }

    const request = scoped[`${prefix}RequestAnimationFrame`]
    if (!request) {
      continue
    }

    currentRequest = request
    scoped.requestAnimationFrame = request

    const cancel =
      scoped[`${prefix}CancelAnimationFrame`] ??
      scoped[`${prefix}CancelRequestAnimationFrame`]
    if (cancel) {
      currentCancel = cancel
      scoped.cancelAnimationFrame = cancel
    }
  }

  if (!currentRequest) {
    let previous = 0

    currentRequest = (callback: FrameRequestCallback): number => {
      const now = new Date().getTime()
      const delay = Math.max(0, 16 - (now - previous))
      const handle = scoped.setTimeout(() => callback(now + delay), delay)
      previous = now + delay
      return handle
    }
    scoped.requestAnimationFrame = currentRequest
  }

  if (!currentCancel) {
    currentCancel = (handle: number): void => {
      scoped.clearTimeout(handle)
    }
    scoped.cancelAnimationFrame = currentCancel
  }
}

if (typeof window !== 'undefined') {
  installRequestAnimationFramePolyfill()
}
