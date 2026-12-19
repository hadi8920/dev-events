"use client"
import Image from "next/image"
import posthog from "posthog-js"

const ExploreBtn = () => {
  const handleClick = () => {
    posthog.capture("explore_events_clicked")
  }

  return (
    <a href="#events" className="mt-7 mx-auto" id="explore-btn" onClick={handleClick}>
      <span>
        Explore Events
        <Image src="/icons/arrow-down.svg" alt="arrow down" width={24} height={26} />
      </span>
    </a>
  )
}

export default ExploreBtn
