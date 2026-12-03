import { useEffect, useState } from 'react'
import { FilesetResolver, PoseLandmarker } from '@mediapipe/tasks-vision'

export type TrackedArm = { x: number; y: number; rotation: number; scale: number }
export type TrackingStatus = 'initialising' | 'detecting' | 'detected' | 'resumed' | 'not-detected' | 'lost' | 'error'

export function usePoseTracking(video: HTMLVideoElement | null, active: boolean) {
  const [status, setStatus] = useState<TrackingStatus>('initialising')
  const [arm, setArm] = useState<TrackedArm | null>(null)
  useEffect(() => {
    if (!active || !video) { queueMicrotask(() => { setStatus('initialising'); setArm(null) }); return }
    let cancelled = false
    let raf = 0
    let landmarker: PoseLandmarker | null = null
    let lastVideoTime = -1
    let lastSeen = 0
    let resumedUntil = 0
    let smoothed: TrackedArm | null = null
    const setup = async () => {
      try {
        const vision = await FilesetResolver.forVisionTasks('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.2.3/wasm')
        const options = { baseOptions: { modelAssetPath: '/models/pose_landmarker_lite.task', delegate: 'GPU' as const }, runningMode: 'VIDEO' as const, numPoses: 1 }
        try { landmarker = await PoseLandmarker.createFromOptions(vision, options) }
        catch { landmarker = await PoseLandmarker.createFromOptions(vision, { ...options, baseOptions: { ...options.baseOptions, delegate: 'CPU' } }) }
        if (cancelled) { landmarker.close(); return }
        setStatus('detecting')
        const loop = () => {
          if (cancelled) return
          if (video.readyState >= 2 && video.currentTime !== lastVideoTime) {
            lastVideoTime = video.currentTime
            try {
              const results = landmarker?.detectForVideo(video, performance.now())
              const points = results?.landmarks?.[0]
              const candidates = points ? [[11, 13, 15], [12, 14, 16]].map(([s, e, w]) => ({ shoulder: points[s], elbow: points[e], wrist: points[w] })) : []
              const visible = candidates.filter(({ elbow, wrist }) => elbow && wrist && (elbow.visibility ?? 0) > .35 && (wrist.visibility ?? 0) > .35)
              if (visible.length) {
                const { shoulder, elbow, wrist } = visible.sort((a, b) => ((b.wrist?.visibility ?? 0) + (b.elbow?.visibility ?? 0)) - ((a.wrist?.visibility ?? 0) + (a.elbow?.visibility ?? 0)))[0]
                const dx = wrist.x - elbow.x, dy = wrist.y - elbow.y
                const angle = Math.atan2(dy, dx) * 180 / Math.PI - 90
                const target = { x: elbow.x * .38 + wrist.x * .62, y: elbow.y * .38 + wrist.y * .62, rotation: angle, scale: Math.max(.62, Math.min(1.35, Math.hypot(dx * video.videoWidth, dy * video.videoHeight) / 310)) }
                void shoulder
                if (!smoothed) smoothed = target
                else {
                  const alpha = .24
                  const delta = ((target.rotation - smoothed.rotation + 540) % 360) - 180
                  smoothed = { x: smoothed.x + (target.x - smoothed.x) * alpha, y: smoothed.y + (target.y - smoothed.y) * alpha, rotation: smoothed.rotation + delta * alpha, scale: smoothed.scale + (target.scale - smoothed.scale) * alpha }
                }
                const now = performance.now()
                if (lastSeen && now - lastSeen > 450) resumedUntil = now + 1000
                lastSeen = now; setArm(smoothed); setStatus(now < resumedUntil ? 'resumed' : 'detected')
              } else if (performance.now() - lastSeen > 450) {
                setStatus(lastSeen ? 'lost' : 'not-detected')
              }
            } catch { setStatus('error') }
          }
          raf = requestAnimationFrame(loop)
        }
        loop()
      } catch {
        if (!cancelled) setStatus('error')
      }
    }
    void setup()
    return () => { cancelled = true; cancelAnimationFrame(raf); landmarker?.close() }
  }, [active, video])
  return { arm, status }
}
