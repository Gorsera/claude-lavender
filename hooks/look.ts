import type { ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { DAY_PATTERN, NIGHT_PATTERN } from './pattern'

type Set = {
  surfaces: readonly [string, string, string, string]
  text: readonly [string, string, string]
  roles: readonly [string, string, string, string, string]
}

const half = ({ surfaces: s, text: t, roles: r }: Set) => ({
  gray: {
    anchors: {
      'surface-0': s[0], 'surface-1': s[1], 'surface-2': s[2], 'surface-3': s[3],
      'text-primary': t[0], 'text-secondary': t[1], 'text-muted': t[2],
    },
  },
  roles: { accent: r[0], danger: r[1], success: r[2], warning: r[3], pro: r[4] },
  git: { added: r[2], removed: r[1], modified: r[3], merged: r[4], closed: r[1], conflicting: r[3], draft: t[2] },
})

// A pattern carries fixed colours, so day and night are two looks, each in one mode.
const day = makeColors({
  label: 'Lavender', only: 'light',
  light: half({
    surfaces: ['#e9e3f6', '#f1edfa', '#f8f5fd', '#f8f5fd'], text: ['#191527', '#463d63', '#6b5d97'],
    roles: ['#6a4fb3', '#ad2f4c', '#2f6d4c', '#855800', '#9a3d82'],
  }),
})
const night = makeColors({
  label: 'Lavender at night', only: 'dark',
  dark: half({
    surfaces: ['#231d38', '#2a2343', '#322a4f', '#352d54'], text: ['#f3effc', '#cbc1e4', '#a194c8'],
    roles: ['#b5a2ee', '#ee8c9f', '#7fc59d', '#dfb365', '#d897c8'],
  }),
})

export const DAY: ThemeSetArgs = { colors: day.theme, backdrop: { vector: DAY_PATTERN }, overrideColorScheme: 'light' }
export const NIGHT: ThemeSetArgs = { colors: night.theme, backdrop: { vector: NIGHT_PATTERN }, overrideColorScheme: 'dark' }
export const problems = [...day.problems, ...night.problems]

/** Night starts at this local hour; day comes back at DAY_FROM. */
export const NIGHT_FROM = 15
export const DAY_FROM = 7

export function isNight(ms: number): boolean {
  const hour = new Date(ms).getHours()

  return hour < DAY_FROM || hour >= NIGHT_FROM
}
