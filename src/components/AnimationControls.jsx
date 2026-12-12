import { DANCES, SPEEDS } from '../hooks/useAnimation'

export default function AnimationControls({ isPlaying, onToggle, dance, onDanceChange, speed, onSpeedChange }) {
  return (
    <section className="controls" aria-label="애니메이션 제어">
      <button
        type="button"
        className={`play-btn ${isPlaying ? 'is-playing' : ''}`}
        onClick={onToggle}
        aria-pressed={isPlaying}
      >
        <span aria-hidden="true">{isPlaying ? '⏸' : '▶'}</span>
        {isPlaying ? '정지' : '춤 시작'}
      </button>

      <fieldset className="control-group">
        <legend>춤 종류</legend>
        <div className="chips" role="radiogroup" aria-label="춤 종류">
          {DANCES.map((d, i) => (
            <button
              key={d.id}
              type="button"
              role="radio"
              aria-checked={dance === d.id}
              className={`chip ${dance === d.id ? 'is-active' : ''}`}
              onClick={() => onDanceChange(d.id)}
              title={`단축키 ${i + 1}`}
            >
              <span aria-hidden="true">{d.emoji}</span> {d.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="control-group">
        <legend>속도</legend>
        <div className="chips" role="radiogroup" aria-label="속도">
          {SPEEDS.map((s) => (
            <button
              key={s.value}
              type="button"
              role="radio"
              aria-checked={speed === s.value}
              className={`chip ${speed === s.value ? 'is-active' : ''}`}
              onClick={() => onSpeedChange(s.value)}
            >
              {s.label}
            </button>
          ))}
        </div>
      </fieldset>

      <p className="shortcuts">
        <kbd>Space</kbd> 재생/정지 · <kbd>→</kbd> 다음 춤 · <kbd>1</kbd>~<kbd>4</kbd> 춤 선택
      </p>
    </section>
  )
}
