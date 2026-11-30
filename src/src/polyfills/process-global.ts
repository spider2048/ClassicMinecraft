import processBrowser from 'process/browser'

;(globalThis as unknown as { process: typeof processBrowser }).process = processBrowser
