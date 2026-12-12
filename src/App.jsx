import Layout from './components/Layout'
import DancingCat from './components/DancingCat'
import AnimationControls from './components/AnimationControls'
import { DANCES, useAnimation } from './hooks/useAnimation'

export default function App() {
  const { isPlaying, toggle, dance, setDance, speed, setSpeed } = useAnimation()
  const current = DANCES.find((d) => d.id === dance)

  return (
    <Layout>
      <DancingCat isPlaying={isPlaying} dance={dance} speed={speed} onToggle={toggle} />
      <AnimationControls
        isPlaying={isPlaying}
        onToggle={toggle}
        dance={dance}
        onDanceChange={setDance}
        speed={speed}
        onSpeedChange={setSpeed}
      />
      <p className="sr-only" aria-live="polite">
        {isPlaying ? `고양이가 ${current.label} 춤을 추는 중` : '고양이가 쉬는 중'}
      </p>
    </Layout>
  )
}
