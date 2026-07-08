export function debounce(fn: () => void, delay: number) {
  let timerId: number

  return function () {
    clearTimeout(timerId)
    timerId = setTimeout(() => {
      fn()
    }, delay)
  }
}
