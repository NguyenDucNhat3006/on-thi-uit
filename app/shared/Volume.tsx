import type { CourseId } from './store'

/** Pre-rendered Cycles stills. Keep the accessible subject name in the adjoining text. */
export function StillLife({ course }: { course?: CourseId }) {
  const subject = course || 'study'
  return (
    <span className="still-life" aria-hidden="true">
      <img
        src={`assets/reading/${subject}.webp`}
        width={course ? 1000 : 1450}
        height={course ? 570 : 944}
        alt=""
        fetchPriority="high"
        draggable={false}
      />
    </span>
  )
}

export function Volume({ course }: { course?: CourseId }) {
  return (
    <img
      src={course ? `assets/reading/${course}-mini.webp` : 'assets/reading/study.webp'}
      className="volume"
      alt=""
      width={course ? 348 : 1450}
      height={course ? 404 : 944}
      draggable={false}
    />
  )
}
