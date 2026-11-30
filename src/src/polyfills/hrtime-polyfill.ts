export type Hrtime = () => number

type PerformanceWithWebkitNow = Performance & {
  webkitNow?: () => number
}

function createHrtime(): Hrtime {
  if (
    typeof window !== 'undefined' &&
    typeof window.performance === 'object' &&
    window.performance !== null
  ) {
    const performance = window.performance as PerformanceWithWebkitNow

    if (typeof performance.now === 'function') {
      return () => performance.now()
    }

    const webkitNow = performance.webkitNow
    if (typeof webkitNow === 'function') {
      return () => webkitNow.call(performance)
    }
  }

  if (typeof Date.now === 'function') {
    return Date.now
  }

  return () => new Date().getTime()
}

export const hrtime: Hrtime = createHrtime()

export default hrtime
