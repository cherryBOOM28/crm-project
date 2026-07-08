export function debounce(fn: (value: string) => void, delay: number) {
  let timerId: number

  return function (value: string) {
    clearTimeout(timerId)
    timerId = setTimeout(() => {
      fn(value)
    }, delay)
  }
}
