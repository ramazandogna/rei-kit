let locks = 0
let previous = ''

/**
 * Stops the page scrolling under an overlay, and returns the function that
 * gives it back.
 *
 * Counted, like `inertOutside`: a drawer opened over a modal holds the lock
 * too, so closing the inner one leaves the page locked under the outer one.
 * The first lock remembers what the page had, and the last release puts that
 * back rather than clearing it, so an app's own `overflow` on `<body>`
 * survives a dialog. Calling the returned function twice releases once.
 */
export function lockScroll(): () => void {
  const body = document.body
  if (locks === 0) {
    previous = body.style.overflow
    body.style.overflow = 'hidden'
  }
  locks++

  let released = false
  return () => {
    if (released) return
    released = true
    locks--
    if (locks === 0) body.style.overflow = previous
  }
}
