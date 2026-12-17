// A still, tiling pattern: the app tiles it itself. The first path is the whole tile in the background colour.

const r = (n: number): string => String(Math.round(n * 10) / 10)

/** A lavender sprig: a long stem and a spike of round buds in whorls. (x, y) is the foot of the stem, `angle` in radians from vertical. */
function sprig(x: number, y: number, angle: number): { stem: string; buds: string } {
  const at = (along: number, side: number): [number, number] => [
    x + along * Math.sin(angle) + side * Math.cos(angle),
    y - along * Math.cos(angle) + side * Math.sin(angle),
  ]
  const bud = (along: number, side: number, radius: number): string => {
    const [cx, cy] = at(along, side)

    return `M${r(cx - radius)} ${r(cy)}a${radius} ${radius} 0 1 0 ${radius * 2} 0a${radius} ${radius} 0 1 0 ${-radius * 2} 0z`
  }
  const whorl = (along: number, width: number, radius: number): string =>
    bud(along, -width, radius) + bud(along + 1.8, 0, radius) + bud(along, width, radius)
  const [tx, ty] = at(50, 0)

  return {
    stem: `M${r(x)} ${r(y)}L${r(tx)} ${r(ty)}`,
    // The lowest whorl stands apart, as on real lavender.
    buds: whorl(25, 3.4, 1.6) + whorl(33, 4, 1.8) + whorl(38.5, 3.8, 1.8) + whorl(44, 3.2, 1.6) + whorl(49, 2.2, 1.4) + bud(54, 0, 1.2),
  }
}

const left = sprig(34, 78, 0.22)
const right = sprig(116, 158, -0.22)

/** Sparse lavender sprigs, set alternately. */
const sprigs = (background: string, stem: string, buds: string) => ({
  viewBox: 160, size: [160, 160], repeat: true,
  paths: [
    { d: 'M0 0H160V160H0z', color: background },
    { d: left.stem + right.stem, strokeWidth: 1, color: stem },
    { d: left.buds + right.buds, color: buds },
  ],
}) as const

export const DAY_PATTERN = sprigs('#e9e3f6', '#d8cfed', '#d6ccee')
export const NIGHT_PATTERN = sprigs('#231d38', '#3a3159', '#4a3f70')
