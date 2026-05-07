import { useEffect, useState } from 'react'
import Star from './Star'

const STAR_SIZE = 50

function Space() {
  const [stars, setStars] = useState([])

  const createStar = () => {
    const id = Date.now()

    const newX = Math.floor(
      Math.random() * (window.innerWidth - STAR_SIZE)
    )

    const newY = Math.floor(
      Math.random() * (window.innerHeight - STAR_SIZE)
    )

    const newStar = {
      id,
      x: newX,
      y: newY
    }

    setStars((prevStars) => [...prevStars, newStar])
  }

  const destroyStar = (id) => {
    setStars((prevStars) =>
      prevStars.filter((star) => star.id !== id)
    )
  }

  useEffect(() => {
    const intervalId = setInterval(() => {
      createStar()
    }, 2500)

    return () => {
      clearInterval(intervalId)
    }
  }, [])

  return (
    <div className="space">
      {stars.map((star) => (
        <Star
          key={star.id}
          id={star.id}
          x={star.x}
          y={star.y}
          destroyStar={destroyStar}
        />
      ))}
    </div>
  )
}

export default Space