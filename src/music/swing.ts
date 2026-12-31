const eighthsPerBar = 8
const rounding = 1e-6

export const swungBar = (bar: number, swing: number) => {
  const eighth = Math.floor(bar * eighthsPerBar + rounding)
  const within = Math.max(0, bar * eighthsPerBar - eighth)
  const middle = 0.5 + swing / 2
  const swung = within < 0.5 ? within * 2 * middle : middle + (within - 0.5) * 2 * (1 - middle)
  return (eighth + swung) / eighthsPerBar
}
