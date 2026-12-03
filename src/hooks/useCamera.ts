import { useCallback, useEffect, useRef, useState } from 'react'

type CameraStatus = 'idle' | 'requesting' | 'ready' | 'error'
type CameraFacing = 'environment' | 'user'

export function useCamera(active: boolean) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoElement, setVideoElement] = useState<HTMLVideoElement | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const requestRef = useRef(0)
  const [status, setStatus] = useState<CameraStatus>('idle')
  const [error, setError] = useState('')
  const [facing, setFacing] = useState<CameraFacing>('environment')
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([])
  const attachVideo = useCallback((element: HTMLVideoElement | null) => { videoRef.current = element; setVideoElement(element) }, [])
  const invalidateRequest = useCallback(() => { requestRef.current += 1 }, [])

  const stop = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null
    if (videoRef.current) videoRef.current.srcObject = null
  }, [])

  const start = useCallback(async (direction: CameraFacing, preferredId?: string) => {
    const requestId = ++requestRef.current
    stop()
    setFacing(direction)
    setStatus('requesting')
    setError('')
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('Camera access is not available in this browser. Use HTTPS or localhost and try a supported browser.')
      const constraints: MediaStreamConstraints = { audio: false, video: preferredId ? { deviceId: { exact: preferredId }, width: { ideal: 1280 }, height: { ideal: 720 } } : { facingMode: { ideal: direction }, width: { ideal: 1280 }, height: { ideal: 720 } } }
      let stream: MediaStream
      try { stream = await navigator.mediaDevices.getUserMedia(constraints) }
      catch (firstError) {
        if (preferredId || (firstError instanceof DOMException && ['NotAllowedError', 'SecurityError'].includes(firstError.name))) throw firstError
        stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: true })
      }
      if (requestId !== requestRef.current) { stream.getTracks().forEach((track) => track.stop()); return }
      streamRef.current = stream
      const video = videoRef.current
      if (!video) throw new Error('The camera preview could not be initialised.')
      video.srcObject = stream
      await video.play()
      const available = await navigator.mediaDevices.enumerateDevices()
      setDevices(available.filter((device) => device.kind === 'videoinput'))
      setStatus('ready')
    } catch (cause) {
      if (requestId !== requestRef.current) return
      stop()
      const name = cause instanceof DOMException ? cause.name : ''
      const message = name === 'NotAllowedError' || name === 'SecurityError'
        ? 'Camera permission was denied. Allow camera access in your browser settings, or continue with manual placement.'
        : name === 'NotFoundError' || name === 'DevicesNotFoundError'
          ? 'No camera was found. Connect a camera or continue with manual placement.'
          : name === 'NotReadableError' || name === 'TrackStartError'
            ? 'The camera could not start. Close other apps using it, then retry.'
            : cause instanceof Error ? cause.message : 'The camera could not start. You can still place the tattoo manually.'
      setError(message)
      setStatus('error')
    }
  }, [stop])

  useEffect(() => {
    if (!active) { invalidateRequest(); stop(); queueMicrotask(() => { setStatus('idle'); setError('') }); return }
    const timer = window.setTimeout(() => void start('environment'), 0)
    return () => { window.clearTimeout(timer); invalidateRequest(); stop() }
  }, [active, invalidateRequest, start, stop])

  const switchCamera = useCallback(async () => {
    if (devices.length < 2) return
    const nextFacing: CameraFacing = facing === 'environment' ? 'user' : 'environment'
    const target = devices.find((device) => {
      const label = device.label.toLowerCase()
      return nextFacing === 'user' ? /front|user|facetime|selfie/.test(label) : /back|rear|environment|world/.test(label)
    })
    const activeId = streamRef.current?.getVideoTracks()[0]?.getSettings().deviceId
    const fallback = devices.find((device) => device.deviceId !== activeId)
    await start(nextFacing, target?.deviceId ?? fallback?.deviceId)
  }, [devices, facing, start])

  const canSwitchCamera = devices.length > 1
  return { videoRef, attachVideo, videoElement, status, error, facing, canSwitchCamera, switchCamera, retryCamera: () => void start(facing) }
}
