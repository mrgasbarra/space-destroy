import { useEffect, useRef } from 'react'

function Star({ id, x, y, destroyStar }) {
  const starRef = useRef(null)

  useEffect(() => {
    starRef.current.focus()
  }, [])

  return (
    <div
      ref={starRef}
      tabIndex="0"
      className="star"
      style={{
        left: `${x}px`,
        top: `${y}px`
      }}
      onClick={() => destroyStar(id)}
    >
      ⭐
    </div>
  )
}

export default