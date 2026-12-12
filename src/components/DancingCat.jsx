import catSvg from '../assets/images/cat.svg?raw'
import { DANCES } from '../hooks/useAnimation'

export default function DancingCat({ isPlaying, dance, speed, onToggle }) {
  const danceLabel = DANCES.find((d) => d.id === dance)?.label

  return (
    <div className="stage">
      <div className="spotlight" aria-hidden="true" />
      <div className={`notes ${isPlaying ? 'is-playing' : ''}`} aria-hidden="true">
        <span>♪</span>
        <span>♫</span>
        <span>♪</span>
        <span>♬</span>
      </div>

      <button
        type="button"
        className={`cat dance-${dance} ${isPlaying ? 'is-playing' : 'is-paused'}`}
        style={{ '--speed': speed }}
        onClick={onToggle}
        aria-pressed={isPlaying}
        aria-label={`고양이 ${isPlaying ? '정지하기' : '춤추게 하기'} (현재 춤: ${danceLabel})`}
      >
        <span className="cat-figure" dangerouslySetInnerHTML={{ __html: catSvg }} />
      </button>

      <div className="floor-shadow" aria-hidden="true" />
      <p className="stage-hint">고양이를 클릭(터치)하면 {isPlaying ? '멈춰요' : '춤을 춰요'}!</p>
    </div>
  )
}
