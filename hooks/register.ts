import type { Register } from 'claude-code'

import { DAY, isNight, NIGHT } from './look'

// Module state: which look is on, and the timer that checks the clock.
let night: boolean | undefined
let timer: { cancel(): void } | undefined

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const apply = async () => {
      const now = isNight(await $.clock.now())
      if (now !== night) {
        await $.theme.set(now ? NIGHT : DAY)
        night = now
      }
    }

    night = undefined
    await apply()
    timer?.cancel()
    timer = $.clock.every(5 * 60_000, apply)

    return next(e)
  })
}
