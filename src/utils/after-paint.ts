/**
 * Runs `callback` once the next frame has painted, when layout is clean.
 *
 * A component that reads scroll or size in `onMounted` forces the browser to
 * lay out the DOM the mount has just dirtied, ahead of its own frame. The same
 * read after the paint costs nothing. Returns a function that cancels it.
 */
export function afterPaint(callback: () => void): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined
  const frame = requestAnimationFrame(() => {
    timer = setTimeout(callback)
  })

  return () => {
    cancelAnimationFrame(frame)
    clearTimeout(timer)
  }
}
