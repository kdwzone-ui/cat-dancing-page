import { useCallback, useEffect, useState } from 'react'

export const DANCES = [
  { id: 'groove', label: '그루브', emoji: '🕺' },
  { id: 'jump', label: '점프', emoji: '🦘' },
  { id: 'spin', label: '빙글빙글', emoji: '🌀' },
  { id: 'wiggle', label: '흔들흔들', emoji: '〰️' },
]

export const SPEEDS = [
  { value: 0.5, label: '느리게' },
  { value: 1, label: '보통' },
  { value: 1.6, label: '빠르게' },
]

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export function useAnimation() {
  // 모션 줄이기 설정을 켠 사용자에게는 정지 상태로 시작
  const [isPlaying, setIsPlaying] = useState(() => !prefersReducedMotion())
  const [dance, setDance] = useState(DANCES[0].id)
  const [speed, setSpeed] = useState(1)

  const toggle = useCallback(() => setIsPlaying((p) => !p), [])

  const nextDance = useCallback(() => {
    setDance((current) => {
      const i = DANCES.findIndex((d) => d.id === current)
      return DANCES[(i + 1) % DANCES.length].id
    })
  }, [])

  // 탭이 숨겨지면 자동 정지 (배터리/성능 절약)
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) setIsPlaying(false)
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  // 키보드 단축키: Space = 재생/정지, →/D = 다음 춤, 1~4 = 춤 선택
  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target.tagName
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return
      if (e.code === 'Space' && tag !== 'BUTTON') {
        e.preventDefault()
        toggle()
      } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
        nextDance()
      } else if (/^[1-4]$/.test(e.key)) {
        setDance(DANCES[Number(e.key) - 1].id)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [toggle, nextDance])

  return { isPlaying, toggle, dance, setDance, nextDance, speed, setSpeed }
}
