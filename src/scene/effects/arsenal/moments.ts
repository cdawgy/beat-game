export const createMoments = <Happening>(capacity: number) => {
  const moments = Array.from({ length: capacity }, () => ({ happening: null as Happening | null, age: 0, lasts: 0 }))
  let next = 0
  let active = 0

  return {
    countActive: () => active,
    start(happening: Happening, lasts: number, delay = 0) {
      Object.assign(moments[next], { happening, lasts, age: -delay })
      next = (next + 1) % capacity
    },
    each(seconds: number, show: (happening: Happening, spent: number) => void) {
      active = moments.filter((moment) => moment.happening).length
      for (const moment of moments) {
        if (!moment.happening) continue
        moment.age += seconds
        if (moment.age >= moment.lasts) moment.happening = null
        else if (moment.age >= 0) show(moment.happening, moment.age / moment.lasts)
      }
    },
    clear() {
      moments.forEach((moment) => (moment.happening = null))
    },
  }
}
