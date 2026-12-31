export type NearestFirst = { add(cell: number, cost: number): void; take(): number; isEmpty(): boolean }

export const createNearestFirst = (): NearestFirst => {
  const cells: number[] = []
  const costs: number[] = []

  const swap = (first: number, second: number) => {
    const cell = cells[first]
    const cost = costs[first]
    cells[first] = cells[second]
    costs[first] = costs[second]
    cells[second] = cell
    costs[second] = cost
  }
  const rise = (from: number) => {
    let index = from
    while (index > 0) {
      const parent = (index - 1) >> 1
      if (costs[parent] <= costs[index]) return
      swap(parent, index)
      index = parent
    }
  }
  const sink = () => {
    let index = 0
    for (;;) {
      let cheapest = index
      for (let child = index * 2 + 1; child <= index * 2 + 2 && child < cells.length; child++) if (costs[child] < costs[cheapest]) cheapest = child
      if (cheapest === index) return
      swap(cheapest, index)
      index = cheapest
    }
  }

  return {
    add(cell, cost) {
      cells.push(cell)
      costs.push(cost)
      rise(cells.length - 1)
    },
    take() {
      const [cell] = cells
      swap(0, cells.length - 1)
      cells.pop()
      costs.pop()
      sink()
      return cell
    },
    isEmpty: () => cells.length === 0,
  }
}
