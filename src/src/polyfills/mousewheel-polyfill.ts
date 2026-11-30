export interface NormalizedWheelEvent {
  originalEvent: Event
  target: EventTarget | null
  type: 'wheel'
  deltaMode: number
  deltaX: number
  deltaY: number
  delatZ: number
  preventDefault(): void
}

export type WheelListener = (event: NormalizedWheelEvent) => void

export type WheelTarget = EventTarget & {
  attachEvent?: (type: string, listener: (event: Event) => void) => void
}

type LegacyWheelEvent = Event & {
  wheelDelta?: number
  wheelDeltaX?: number
  detail?: number
  srcElement?: EventTarget | null
  returnValue?: boolean
}

type WheelEventName =
  | 'wheel'
  | 'mousewheel'
  | 'DOMMouseScroll'
  | 'MozMousePixelScroll'

type WheelEventListener = (event: Event) => void

const wheelEventName: Exclude<WheelEventName, 'MozMousePixelScroll'> = (() => {
  if (typeof document === 'undefined') {
    return 'wheel'
  }

  if ('onwheel' in document.createElement('div')) {
    return 'wheel'
  }

  const legacyDocument = document as Document & { onmousewheel?: unknown }
  if (legacyDocument.onmousewheel !== undefined) {
    return 'mousewheel'
  }

  return 'DOMMouseScroll'
})()

const usesAddEventListener =
  typeof window !== 'undefined' && typeof window.addEventListener === 'function'

function attach(
  target: WheelTarget,
  type: WheelEventName,
  listener: WheelEventListener,
  capture: boolean,
): void {
  if (usesAddEventListener) {
    target.addEventListener(type, listener, capture)
    return
  }

  target.attachEvent?.(`on${type}`, listener)
}

function normalizeEvent(event: Event): NormalizedWheelEvent {
  const source = (event ??
    (typeof window !== 'undefined' ? window.event : undefined)) as LegacyWheelEvent

  const normalized: NormalizedWheelEvent = {
    originalEvent: source,
    target: source.target ?? source.srcElement ?? null,
    type: 'wheel',
    deltaMode: source.type === 'MozMousePixelScroll' ? 0 : 1,
    deltaX: 0,
    deltaY: 0,
    delatZ: 0,
    preventDefault(): void {
      if (typeof source.preventDefault === 'function') {
        source.preventDefault()
      } else {
        source.returnValue = false
      }
    },
  }

  if (wheelEventName === 'mousewheel') {
    normalized.deltaY = (source.wheelDelta ?? 0) * -0.025

    if (source.wheelDeltaX) {
      normalized.deltaX = source.wheelDeltaX * -0.025
    }
  } else {
    normalized.deltaY = source.detail ?? 0
  }

  return normalized
}

function wrapListener(listener: WheelListener): WheelEventListener {
  if (wheelEventName === 'wheel') {
    return (event: Event): void => {
      listener(event as unknown as NormalizedWheelEvent)
    }
  }

  return (event: Event): void => {
    listener(normalizeEvent(event))
  }
}

export function addWheelListener(
  target: WheelTarget,
  listener: WheelListener,
  capture = false,
): void {
  const wrapped = wrapListener(listener)

  attach(target, wheelEventName, wrapped, capture)

  if (wheelEventName === 'DOMMouseScroll') {
    attach(target, 'MozMousePixelScroll', wrapped, capture)
  }
}

export default addWheelListener
