const farAway = 1e9

const sweepLine = (values: Float32Array, start: number, stride: number, count: number, line: Float64Array, parabolas: Int32Array, borders: Float64Array) => {
  for (let index = 0; index < count; index++) line[index] = values[start + index * stride]
  let last = 0
  parabolas[0] = 0
  borders[0] = -Infinity
  borders[1] = Infinity
  for (let index = 1; index < count; index++) {
    let crossing = 0
    do {
      const rival = parabolas[last]
      crossing = (line[index] + index * index - line[rival] - rival * rival) / (2 * (index - rival))
    } while (crossing <= borders[last] && --last >= 0)
    last += 1
    parabolas[last] = index
    borders[last] = crossing
    borders[last + 1] = Infinity
  }
  last = 0
  for (let index = 0; index < count; index++) {
    while (borders[last + 1] < index) last += 1
    const away = index - parabolas[last]
    values[start + index * stride] = away * away + line[parabolas[last]]
  }
}

export const distancesTo = (cellsAcross: number, cellSize: number, isSource: (cell: number) => boolean): Float32Array => {
  const values = new Float32Array(cellsAcross ** 2)
  for (let cell = 0; cell < values.length; cell++) values[cell] = isSource(cell) ? 0 : farAway
  const line = new Float64Array(cellsAcross)
  const parabolas = new Int32Array(cellsAcross + 1)
  const borders = new Float64Array(cellsAcross + 2)
  for (let column = 0; column < cellsAcross; column++) sweepLine(values, column, cellsAcross, cellsAcross, line, parabolas, borders)
  for (let row = 0; row < cellsAcross; row++) sweepLine(values, row * cellsAcross, 1, cellsAcross, line, parabolas, borders)
  for (let cell = 0; cell < values.length; cell++) values[cell] = Math.sqrt(values[cell]) * cellSize
  return values
}

export const softened = (values: Float32Array, cellsAcross: number): Float32Array => {
  const result = Float32Array.from(values)
  for (let row = 1; row < cellsAcross - 1; row++) {
    for (let column = 1; column < cellsAcross - 1; column++) {
      const cell = row * cellsAcross + column
      const beside = values[cell - 1] + values[cell + 1] + values[cell - cellsAcross] + values[cell + cellsAcross]
      const diagonal = values[cell - cellsAcross - 1] + values[cell - cellsAcross + 1] + values[cell + cellsAcross - 1] + values[cell + cellsAcross + 1]
      result[cell] = values[cell] * 0.25 + beside * 0.125 + diagonal * 0.0625
    }
  }
  return result
}
