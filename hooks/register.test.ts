import type { ThemeSetArgs } from 'claude-code'
import { expect, mock, test } from 'claude-code/testing'

import { problems } from './look'

test('both palettes can be painted', () => {
  expect(problems.filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
})

test('night from 15:00, day again at 7:00', async ($, on) => {
  const modes: unknown[] = []
  const clock = mock.clock(on, { now: new Date(2026, 11, 11, 14, 50).getTime() })

  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('theme.set', (_, e) => {
    modes.push((e as ThemeSetArgs).overrideColorScheme)
    return { value: { isDrawn: true, requestId: 'backdrop' } }
  })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(modes).toEqual(['light'])
  await clock.advance(20 * 60_000)
  expect(modes).toEqual(['light', 'dark'])
  await clock.advance(16 * 3_600_000)
  expect(modes).toEqual(['light', 'dark', 'light'])
})
