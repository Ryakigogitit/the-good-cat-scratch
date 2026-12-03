import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { toBlob as renderDomToBlob } from 'html-to-image'
import { useCamera } from './hooks/useCamera'
import { usePoseTracking } from './hooks/usePoseTracking'
import './App.css'

type Screen = 'home' | 'try-on' | 'receipt'
type ToolName = 'move' | 'rotate' | 'size' | 'opacity'
type Tattoo = { id: number; name: string; image: string; tag: string }
type Placement = { scale: number; offsetX: number; offsetY: number; rotation: number; opacity: number; flipped: boolean }

const tattoos: Tattoo[] = [
  { id: 1, name: 'Dreams', image: '/images/tattoos/tattoo-flash-01.jpeg', tag: 'BLACKWORK' },
  { id: 2, name: 'Metamorphism', image: '/images/tattoos/tattoo-flash-02.jpeg', tag: 'FINE LINE' },
  { id: 3, name: 'Rolling roar', image: '/images/tattoos/tattoo-flash-03.jpeg', tag: 'BLACKWORK' },
  { id: 4, name: 'Fearless farah', image: '/images/tattoos/tattoo-flash-04.jpeg', tag: 'BLACKWORK' },
]
const defaultTattoo: Tattoo = { id: 0, name: 'Coiled serpent', image: '/images/camera/tattoo-overlay.svg', tag: 'BLACKWORK' }

const iconPath = (name: string) => `/images/icons/${name}.svg`

function Mark({ size = 44 }: { size?: number }) {
  return <img className="brand-mark" src="/images/logo/studio-logo.png" alt="" width={size} height={size} />
}

function Icon({ name, className = '' }: { name: string; className?: string }) {
  return <img className={`icon ${className}`} src={iconPath(name)} alt="" aria-hidden="true" />
}

function Brand({ compact = false }: { compact?: boolean }) {
  return <a className={`brand ${compact ? 'brand-compact' : ''}`} href="/" aria-label="The Good Cat Scratch home">
    <Mark size={compact ? 36 : 44} />
    <span>THE GOOD CAT SCRATCH</span>
  </a>
}

function Button({ children, variant = 'teal', icon, onClick, className = '', disabled = false, type = 'button', ariaLabel }: {
  children: ReactNode; variant?: 'teal' | 'paper' | 'yellow' | 'magenta'; icon?: string; onClick?: () => void;
  className?: string; disabled?: boolean; type?: 'button' | 'submit'; ariaLabel?: string
}) {
  return <button type={type} className={`button button-${variant} ${className}`} onClick={onClick} disabled={disabled} aria-label={ariaLabel}>
    {icon && <Icon name={icon} />}{children}
  </button>
}

function Header({ screen, onHome, onTryOn, onUpload, cameraFacing, cameraCanSwitch, onCameraSwitch }: { screen: Screen; onHome: () => void; onTryOn: () => void; onUpload?: () => void; cameraFacing?: 'user' | 'environment'; cameraCanSwitch?: boolean; onCameraSwitch?: () => void }) {
  if (screen === 'home') return <header className="site-header home-header">
    <div className="header-inner">
      <Brand />
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#tattoos">TATTOOS</a><a href="#footer">ARTISTS</a><a href="#footer">ABOUT</a>
      </nav>
      <Button onClick={onTryOn}>TRY IT ON</Button>
    </div>
  </header>

  return <header className="site-header compact-header">
    <div className="header-inner">
      <Button variant="paper" icon="back" onClick={onHome}>BACK</Button>
      <Brand compact />
      <div className="header-actions">
        {screen === 'try-on' ? <>
          <Button icon="upload" onClick={onUpload}>UPLOAD TATTOO</Button>
          <Button variant="paper" icon="camera" className="rear-camera" onClick={onCameraSwitch} disabled={!cameraCanSwitch} ariaLabel={cameraCanSwitch ? `Switch to ${cameraFacing === 'user' ? 'rear' : 'front'} camera` : 'Only one camera is available'}>{cameraFacing === 'user' ? 'FRONT CAM' : 'REAR CAM'}</Button>
        </> : <span className="record-label">TATTOO PLACEMENT RECORD</span>}
      </div>
    </div>
  </header>
}

function TattooCard({ tattoo, selected, onSelect, onTry }: { tattoo: Tattoo; selected: boolean; onSelect: () => void; onTry: () => void }) {
  return <article className={`tattoo-card ${selected ? 'is-selected' : ''}`}>
    <button className="tattoo-art" onClick={onSelect} aria-label={`Select ${tattoo.name}`}>
      <img src={tattoo.image} alt={`${tattoo.name} tattoo artwork`} />
      {selected && <span className="selected-stamp">SELECTED</span>}
    </button>
    <div className="tattoo-meta">
      <div className="tattoo-title-row"><h3>{tattoo.name}</h3><Icon name="arrow" className="card-arrow" /></div>
      <div className="tattoo-bottom"><span className="tag">{tattoo.tag}</span><Button variant="paper" onClick={onTry}>TRY ON <span aria-hidden="true">↗</span></Button></div>
    </div>
  </article>
}

function HomeScreen({ selected, showSelected, setSelected, onTryOn }: { selected: Tattoo; showSelected: boolean; setSelected: (tattoo: Tattoo) => void; onTryOn: () => void }) {
  return <>
    <Header screen="home" onHome={() => undefined} onTryOn={onTryOn} />
    <main className="home-page">
      <div className="home-main">
        <section className="home-hero">
          <div className="hero-copy">
            <span className="badge badge-yellow"><Icon name="status" /> AR TATTOO PREVIEW</span>
            <h1>TRY YOUR NEXT INK,<br />BEFORE IT SINKS.</h1>
            <p>An artwork placed on you.</p>
            <div className="hero-actions">
              <Button icon="studio" onClick={onTryOn}>THE TRY-ON STUDIO</Button>
              <a className="button button-paper" href="#tattoos">EXPLORE TATTOOS <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <figure className="hero-photo-frame">
            <img src="/images/homepage/hero-section-image.jpeg" alt="Tattoo artist working on a client's arm" />
            <figcaption><span>THE GOOD CAT SCRATCH</span><span>STUDIO ARCHIVE</span></figcaption>
          </figure>
        </section>
      </div>

      <section id="tattoos" className="featured-section">
        <div className="featured-content">
          <div className="section-heading">
            <div><p className="eyebrow">CURATED FLASH &amp; ARTWORK</p><h2>FEATURED TATTOO ARTWORK</h2></div>
            <a className="button button-paper" href="#tattoos">VIEW ALL <span aria-hidden="true">{String.fromCodePoint(0x2197)}</span></a>
          </div>
          <div className="tattoo-grid">
            {tattoos.map((tattoo) => <TattooCard key={tattoo.id} tattoo={tattoo} selected={showSelected && selected.id === tattoo.id}
              onSelect={() => setSelected(tattoo)} onTry={() => { setSelected(tattoo); onTryOn() }} />)}
          </div>
        </div>
      </section>

      <div className="home-main">
        <section className="promo-section">
          <div className="promo-photo"><img src="/images/homepage/ar-try-on-image.jpeg" alt="Previewing tattoo ideas on an arm" /></div>
          <div className="promo-copy"><p className="eyebrow">THE TRY-ON STUDIO</p><h2>DON'T JUST IMAGINE IT.<br />TRY IT.</h2>
            <p>Preview studio tattoo designs in a visual try-on simulation. Adjust scale and placement before you commit.</p>
            <Button icon="studio" onClick={onTryOn}>THE TRY-ON STUDIO</Button>
          </div>
        </section>
      </div>
    </main>
    <footer id="footer" className="site-footer">
      <div className="footer-main"><div className="footer-brand"><Mark size={48} /><div><strong>THE GOOD CAT SCRATCH</strong><p>Contemporary tattoo studio and digital try-on destination.</p></div></div>
        <div><p className="eyebrow">EXPLORE</p><nav className="footer-nav"><a href="#tattoos">TATTOOS</a><a href="#footer">ARTISTS</a><a href="#footer">ABOUT</a><button onClick={onTryOn}>THE TRY-ON STUDIO</button></nav></div>
        <div><p className="eyebrow">STUDIO LINK</p><a className="studio-link" href="#footer">THEGOODCATSCRATCH.COM <span>↗</span></a></div>
      </div>
      <div className="footer-legal"><span>© THE GOOD CAT SCRATCH</span><span>ALL RIGHTS RESERVED</span></div>
    </footer>
  </>
}

function CameraScreen({ tattoo, onHome, onCaptured, captureState, setCaptureState, onUpload, onPlacementChange, visible }: {
  tattoo: Tattoo; onHome: () => void; onCaptured: (image: string) => void; captureState: string | null;
  setCaptureState: (state: string | null) => void; onUpload: (file: File) => void;
  onPlacementChange: (placement: Placement) => void; visible: boolean
}) {
  const stageRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState<ToolName | null>('size')
  const [scale, setScale] = useState(1)
  const [offsetX, setOffsetX] = useState(0)
  const [offsetY, setOffsetY] = useState(0)
  const [rotation, setRotation] = useState(-8)
  const [opacity, setOpacity] = useState(85)
  const [flipped, setFlipped] = useState(false)
  const [captureError, setCaptureError] = useState('')
  const [isCapturing, setIsCapturing] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const [stageSize, setStageSize] = useState({ width: 0, height: 0 })
  const { videoRef, attachVideo, videoElement, status: cameraStatus, error: cameraError, facing: cameraFacing, canSwitchCamera, switchCamera, retryCamera } = useCamera(visible)
  const { arm, status: trackingStatus } = usePoseTracking(videoElement, visible && cameraStatus === 'ready' && !isCapturing && !captureState)
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const observer = new ResizeObserver(([entry]) => setStageSize({ width: entry.contentRect.width, height: entry.contentRect.height }))
    observer.observe(stage)
    return () => observer.disconnect()
  }, [])
  const tracking = cameraStatus === 'ready' && (trackingStatus === 'detected' || trackingStatus === 'resumed')
  const hasTrackingAnchor = tracking || (cameraStatus === 'ready' && trackingStatus === 'lost' && arm !== null)
  const video = videoElement
  let trackedX = 0, trackedY = 0
  if (hasTrackingAnchor && arm && stageSize.width && stageSize.height && video?.videoWidth && video.videoHeight) {
    const cover = Math.max(stageSize.width / video.videoWidth, stageSize.height / video.videoHeight)
    const shownW = video.videoWidth * cover, shownH = video.videoHeight * cover
    trackedX = (arm.x * shownW - (shownW - stageSize.width) / 2 - stageSize.width / 2) * (cameraFacing === 'user' ? -1 : 1)
    trackedY = arm.y * shownH - (shownH - stageSize.height) / 2 - stageSize.height / 2
  }
  const finalRotation = rotation + (hasTrackingAnchor && arm ? arm.rotation : 0)
  const finalScale = scale * (hasTrackingAnchor && arm ? arm.scale : 1)

  useEffect(() => {
    if (!captureState && !isCapturing) onPlacementChange({ scale: finalScale, offsetX, offsetY, rotation: Math.round(finalRotation), opacity, flipped })
  }, [captureState, isCapturing, finalScale, offsetX, offsetY, finalRotation, opacity, flipped, onPlacementChange])

  const reset = () => { setScale(1); setOffsetX(0); setOffsetY(0); setRotation(-8); setOpacity(85); setFlipped(false); setActive(null); setCaptureState(null) }
  const makeCapture = async () => {
    if (isCapturing || captureState) return
    setCaptureError('')
    const stage = stageRef.current
    const videoElement = videoRef.current
    if (!stage || !videoElement || cameraStatus !== 'ready' || !videoElement.videoWidth || !videoElement.videoHeight) { setCaptureError('A live camera image is needed to capture this preview.'); return }
    const overlay = stage.querySelector<HTMLElement>('.tattoo-overlay')
    const overlayRect = overlay?.getBoundingClientRect()
    if (!overlay || !overlayRect) { setCaptureError('The tattoo preview is not ready to capture.'); return }
    const capturedPlacement: Placement = { scale: finalScale, offsetX, offsetY, rotation: Math.round(finalRotation), opacity, flipped }
    setIsCapturing(true)
    try {
    const canvas = document.createElement('canvas')
    const rect = stage.getBoundingClientRect()
    canvas.width = Math.max(640, Math.round(rect.width * 2))
    canvas.height = Math.max(420, Math.round(rect.height * 2))
    const ctx = canvas.getContext('2d')
    if (!ctx) { setCaptureError('Your browser could not prepare the preview image.'); return }
    const ratio = canvas.width / rect.width
    ctx.scale(ratio, ratio)
    const cover = Math.max(rect.width / videoElement.videoWidth, rect.height / videoElement.videoHeight)
    const sourceX = (videoElement.videoWidth * cover - rect.width) / (2 * cover)
    const sourceY = (videoElement.videoHeight * cover - rect.height) / (2 * cover)
    const sourceW = rect.width / cover, sourceH = rect.height / cover
    ctx.save()
    if (cameraFacing === 'user') { ctx.translate(rect.width, 0); ctx.scale(-1, 1) }
    ctx.drawImage(videoElement, sourceX, sourceY, sourceW, sourceH, 0, 0, rect.width, rect.height)
    ctx.restore()
    const art = new Image()
    art.crossOrigin = 'anonymous'
    art.src = tattoo.image
    try { await art.decode() } catch { setCaptureError('The selected tattoo artwork could not be loaded.'); return }
    ctx.save()
    ctx.globalAlpha = opacity / 100
    ctx.globalCompositeOperation = 'multiply'
    ctx.translate(overlayRect.left - rect.left + overlayRect.width / 2, overlayRect.top - rect.top + overlayRect.height / 2)
    ctx.rotate(finalRotation * Math.PI / 180)
    ctx.scale(flipped ? -1 : 1, 1)
    const boxWidth = (overlay?.clientWidth ?? overlayRect.width) * finalScale
    const boxHeight = (overlay?.clientHeight ?? overlayRect.height) * finalScale
    const artScale = Math.min(boxWidth / art.naturalWidth, boxHeight / art.naturalHeight)
    const artWidth = art.naturalWidth * artScale, artHeight = art.naturalHeight * artScale
    ctx.drawImage(art, -artWidth / 2, -artHeight / 2, artWidth, artHeight)
    ctx.restore()
    onPlacementChange(capturedPlacement)
    onCaptured(canvas.toDataURL('image/png'))
    setCaptureState('PREVIEW CAPTURED')
    } catch { setCaptureError('The browser could not capture this image. Check the camera and artwork, then try again.') }
    finally { setIsCapturing(false) }
  }

  const retake = () => { setCaptureError(''); setCaptureState(null) }

  return <div className="try-on-screen" style={{ display: visible ? 'flex' : 'none' }}>
    <Header screen="try-on" onHome={onHome} onTryOn={() => undefined} onUpload={() => fileRef.current?.click()} cameraFacing={cameraFacing} cameraCanSwitch={canSwitchCamera} onCameraSwitch={() => void switchCamera()} />
    <input ref={fileRef} className="visually-hidden" type="file" accept="image/*" onChange={(event) => {
      const file = event.currentTarget.files?.[0]; if (file) onUpload(file); event.currentTarget.value = ''
    }} />
    <main className={`camera-stage ${captureState ? 'is-captured' : ''}`} ref={stageRef}>
      <video ref={attachVideo} className={`camera-video ${cameraFacing === 'user' ? 'is-mirrored' : ''}`} autoPlay muted playsInline aria-label="Live camera preview" />
      {captureState && <img className="capture-frozen-image" src={captureState} alt="Captured tattoo preview" />}
      {captureState && <div className="retake-positioner"><button className="retake-button" type="button" aria-label="Retake" title="Retake" onClick={retake}><img src="/images/icons/undo-icon-screen-two.png" alt="" /></button></div>}
      <div className={`camera-status ${captureState ? 'is-captured' : ''}`}><span className="badge badge-white"><i className={`status-dot ${tracking ? 'is-live' : ''}`} /> {captureState ? 'PREVIEW CAPTURED' : cameraStatus === 'ready' ? trackingStatus === 'resumed' ? 'TRACKING RESUMED' : tracking ? 'ARM DETECTED' : trackingStatus === 'error' ? 'MANUAL MODE' : trackingStatus === 'lost' ? 'TRACKING LOST' : trackingStatus === 'not-detected' ? 'ARM NOT DETECTED' : 'DETECTING ARM' : cameraStatus === 'requesting' ? 'INITIALISING CAMERA' : 'CAMERA UNAVAILABLE'}</span>
        <Button className="receipt-cta" variant="paper" onClick={() => location.pathname !== '/receipt' && window.dispatchEvent(new CustomEvent('request-receipt'))} disabled={!captureState}>
          <span className="receipt-cta-label-desktop">GENERATE MY RECEIPT</span><span className="receipt-cta-label-mobile">GENERATE RECEIPT</span> <span aria-hidden="true">→</span>
        </Button>
        <span className="stage-spacer" />
      </div>
      {(cameraError || trackingStatus === 'error' || captureError) && <div className="camera-feedback" role="status">{captureError || cameraError || 'Arm detection is unavailable. Manual placement is ready.'}{cameraStatus === 'error' && <button onClick={retryCamera}>RETRY CAMERA</button>}</div>}
      <div className="alignment-guide" aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="tattoo-overlay" style={{ left: `calc(50% + ${trackedX + offsetX}px)`, top: `calc(50% + ${trackedY + offsetY}px)`, transform: `translate(-50%, -50%) rotate(${finalRotation}deg) scale(${flipped ? -finalScale : finalScale}, ${finalScale})`, opacity: opacity / 100 }}>
        <img src={tattoo.image} alt={`${tattoo.name} preview overlay`} />
      </div>
      <div className="size-readout"><div className="readout-top"><span>SIZE · APPROX.</span><strong>{(11.4 * finalScale).toFixed(1)} × {(16 * finalScale).toFixed(1)} CM</strong></div>
        {active === 'size' && <input className="size-range" type="range" min="0.55" max="1.5" step="0.01" value={scale} aria-label="Tattoo size" disabled={Boolean(captureState) || isCapturing} onChange={(e) => setScale(Number(e.target.value))} />}
        <div className="readout-bottom"><span>6.8 CM</span><span>ASPECT LOCKED</span><span>19.4 CM</span></div></div>
    </main>
    <section className="control-dock" aria-label="Tattoo controls">
      {active && active !== 'size' && <div className="control-slider-panel">
        {active === 'move' ? <><label htmlFor="tool-slider-x">MOVE X <output>{offsetX}px</output></label><input id="tool-slider-x" type="range" min="-220" max="220" step="1" value={offsetX} disabled={Boolean(captureState) || isCapturing} onChange={(e) => setOffsetX(Number(e.target.value))} /><label htmlFor="tool-slider-y">MOVE Y <output>{offsetY}px</output></label><input id="tool-slider-y" type="range" min="-220" max="220" step="1" value={offsetY} disabled={Boolean(captureState) || isCapturing} onChange={(e) => setOffsetY(Number(e.target.value))} /></> : <><label htmlFor="tool-slider">{active.toUpperCase()} <output>{active === 'rotate' ? `${rotation}°` : `${opacity}%`}</output></label><input id="tool-slider" type="range" min={active === 'rotate' ? -45 : 15} max={active === 'rotate' ? 45 : 100} step="1" value={active === 'rotate' ? rotation : opacity} disabled={Boolean(captureState) || isCapturing} onChange={(e) => { const n = Number(e.target.value); if (active === 'rotate') setRotation(n); else setOpacity(n) }} /></>}
      </div>}
      <div className="tool-row">
        <ToolButton name="MOVE" icon="move" active={active === 'move'} disabled={Boolean(captureState) || isCapturing} onClick={() => setActive(active === 'move' ? null : 'move')} />
        <ToolButton name="ROTATE" icon="rotate" active={active === 'rotate'} disabled={Boolean(captureState) || isCapturing} onClick={() => setActive(active === 'rotate' ? null : 'rotate')} />
        <ToolButton name="SIZE" icon="size" active={active === 'size'} disabled={Boolean(captureState) || isCapturing} onClick={() => setActive(active === 'size' ? null : 'size')} />
        <ToolButton name="CAPTURE" icon="capture" prominent disabled={Boolean(captureState) || isCapturing || cameraStatus !== 'ready'} onClick={() => void makeCapture()} />
        <ToolButton name="OPACITY" icon="opacity" active={active === 'opacity'} disabled={Boolean(captureState) || isCapturing} onClick={() => setActive(active === 'opacity' ? null : 'opacity')} />
        <ToolButton name="FLIP" icon="flip" active={flipped} disabled={Boolean(captureState) || isCapturing} onClick={() => setFlipped(!flipped)} />
        <ToolButton name="RESET" icon="reset" disabled={Boolean(captureState) || isCapturing} onClick={reset} />
      </div>
    </section>
  </div>
}

function ToolButton({ name, icon, active, prominent, disabled = false, onClick }: { name: string; icon: string; active?: boolean; prominent?: boolean; disabled?: boolean; onClick: () => void }) {
  return <button className={`tool-button ${active ? 'tool-active' : ''} ${prominent ? 'tool-capture' : ''}`} onClick={onClick} aria-pressed={active} disabled={disabled}>
    <span><Icon name={icon} /></span><b>{name}</b>
  </button>
}

function ReceiptScreen({ tattoo, image, placement, onBack }: { tattoo: Tattoo; image: string; placement: Placement; onBack: () => void }) {
  const [printState, setPrintState] = useState<'PREPARING' | 'PRINTING' | 'YOUR RECEIPT IS READY.'>('PREPARING')
  const [printComplete, setPrintComplete] = useState(false)
  const [revealing, setRevealing] = useState(false)
  const [exporting, setExporting] = useState(false)
  const [exportMessage, setExportMessage] = useState('')
  const receiptRef = useRef<HTMLElement>(null)
  const [reference] = useState(() => `TGCS-${crypto.randomUUID().replace(/-/g, '').slice(0, 4).toUpperCase()}`)
  const date = new Date().toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).toUpperCase()
  const widthCm = 11.4 * placement.scale
  const heightCm = 16 * placement.scale

  useEffect(() => {
    const first = window.setTimeout(() => { setPrintState('PRINTING'); setRevealing(true) }, 400)
    const second = window.setTimeout(() => { setPrintState('YOUR RECEIPT IS READY.'); setPrintComplete(true) }, 3650)
    return () => { window.clearTimeout(first); window.clearTimeout(second) }
  }, [])

  const createReceiptPng = async () => {
    const node = receiptRef.current
    if (!node) throw new Error('The receipt is not available to export yet.')
    await document.fonts.ready
    await Promise.all(Array.from(node.querySelectorAll('img')).map(async (img) => {
      if (!img.complete) await new Promise<void>((resolve, reject) => {
        img.addEventListener('load', () => resolve(), { once: true })
        img.addEventListener('error', () => reject(new Error(`Could not load ${img.alt || 'receipt image'}.`)), { once: true })
      })
      if (img.complete && img.naturalWidth === 0) throw new Error(`Could not load ${img.alt || 'receipt image'}.`)
      if (typeof img.decode === 'function') await img.decode()
    }))
    const blob = await renderDomToBlob(node, { backgroundColor: '#ffffff', cacheBust: true, pixelRatio: 3 })
    if (!blob) throw new Error('The browser could not render the receipt as a PNG.')
    return blob
  }

  const downloadBlob = (blob: Blob) => {
    const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `the-good-cat-scratch-${reference.toLowerCase()}.png`; a.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 3000)
  }
  const handleExport = async (shareReceipt: boolean) => {
    setExporting(true); setExportMessage('')
    try {
      const blob = await createReceiptPng()
      if (shareReceipt) {
        const file = new File([blob], `tattoo-receipt-${reference}.png`, { type: 'image/png' })
        if (navigator.share && navigator.canShare?.({ files: [file] })) {
          await navigator.share({ files: [file], title: 'The Good Cat Scratch — Tattoo Placement Record' })
          return
        }
      }
      downloadBlob(blob)
      if (shareReceipt) setExportMessage('Sharing is unavailable here. Your receipt PNG was downloaded instead.')
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
      setExportMessage(error instanceof Error ? error.message : 'The receipt could not be exported. Please try again.')
    } finally { setExporting(false) }
  }

  return <div className="receipt-screen">
    <Header screen="receipt" onHome={onBack} onTryOn={() => undefined} />
    <main className="receipt-main">
      <div className="print-status"><i className="status-dot" /><span>{printState}</span></div>
      <div className="printer-stage">
        <div className={`receipt-emitter ${revealing ? 'is-revealing' : ''}`} aria-hidden={!printComplete}>
          <article ref={receiptRef} className="receipt-paper">
        <header className="receipt-top"><h2>THE GOOD CAT SCRATCH</h2><strong>TATTOO PLACEMENT RECORD</strong><div><span>REF #{reference}</span><span>{date}</span></div></header>
        <h1>YOUR INK.<br />YOUR PLACEMENT.</h1>
        <div className="receipt-photo"><img src={image} alt={`Captured ${tattoo.name} tattoo preview`} /></div>
        <div className="receipt-rows">
          <ReceiptRow label="TATTOO DESIGN" value={tattoo.name.toUpperCase()} />
          <ReceiptRow label="BODY PLACEMENT" value="FOREARM" />
          <div className="measurement-grid"><div><span>WIDTH · APPROX.</span><strong>{widthCm.toFixed(1)} CM</strong></div><div><span>HEIGHT · APPROX.</span><strong>{heightCm.toFixed(1)} CM</strong></div></div>
          <ReceiptRow label="ROTATION" value={`${placement.rotation}°`} /><ReceiptRow label="OPACITY" value={`${placement.opacity}%`} />
        </div>
        <footer className="receipt-footer"><strong>MADE TO BE YOURS.</strong><span>THE GOOD CAT SCRATCH</span><p>Visual placement reference only.<br />Final dimensions and positioning<br />must be verified by your tattoo artist.</p></footer>
          </article>
        </div>
        <img className="printer-illustration" src="/images/receipt/printer.svg" alt="Neo-brutalist thermal receipt printer" />
      </div>
      {exportMessage && <p className="export-feedback" role="status">{exportMessage}</p>}
      <div className="receipt-actions"><Button icon="download" onClick={() => void handleExport(false)} disabled={!printComplete || exporting}>{exporting ? 'PREPARING PNG…' : 'DOWNLOAD PNG'}</Button><Button variant="paper" icon="share" onClick={() => void handleExport(true)} disabled={!printComplete || exporting}>SHARE</Button></div>
    </main>
  </div>
}

function ReceiptRow({ label, value }: { label: string; value: string }) {
  return <div className="receipt-row"><span>{label}</span><strong>{value}</strong></div>
}

function App() {
  const [screen, setScreen] = useState<Screen>(() => location.pathname === '/try-on' ? 'try-on' : 'home')
  const [selected, setSelected] = useState<Tattoo>(defaultTattoo)
  const [selectionMade, setSelectionMade] = useState(false)
  const [custom, setCustom] = useState<Tattoo | null>(null)
  const [captured, setCaptured] = useState<string | null>(null)
  const [placement, setPlacement] = useState<Placement>({ scale: 1, offsetX: 0, offsetY: 0, rotation: -8, opacity: 85, flipped: false })
  const currentTattoo = custom ?? selected

  const navigate = useCallback((next: Screen, replace = false) => {
    const target = next === 'receipt' && !captured ? 'try-on' : next
    const path = target === 'home' ? '/' : `/${target}`
    if (replace) history.replaceState({ screen: target }, '', path); else history.pushState({ screen: target }, '', path)
    setScreen(target); window.scrollTo(0, 0)
  }, [captured])

  useEffect(() => {
    const onPop = () => setScreen(location.pathname === '/try-on' ? 'try-on' : location.pathname === '/receipt' && captured ? 'receipt' : 'home')
    window.addEventListener('popstate', onPop)
    const onReceipt = () => { if (captured) navigate('receipt') }
    window.addEventListener('request-receipt', onReceipt)
    return () => { window.removeEventListener('popstate', onPop); window.removeEventListener('request-receipt', onReceipt) }
  }, [captured, navigate])

  const handleUpload = (file: File) => {
    const url = URL.createObjectURL(file)
    const uploaded: Tattoo = { id: 0, name: file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '), image: url, tag: 'YOUR DESIGN' }
    if (custom?.image.startsWith('blob:')) URL.revokeObjectURL(custom.image)
    setCustom(uploaded); setCaptured(null)
  }

  return <div className="app-shell">
    {screen === 'home' && <HomeScreen selected={currentTattoo} showSelected={selectionMade} setSelected={(tattoo) => { setCustom(null); setSelected(tattoo); setSelectionMade(true); setCaptured(null) }} onTryOn={() => navigate('try-on')} />}
    <CameraScreen key={currentTattoo.id + currentTattoo.image} tattoo={currentTattoo} onHome={() => navigate('home')}
      onCaptured={setCaptured} captureState={captured} setCaptureState={(state) => { if (!state) setCaptured(null) }} onUpload={handleUpload}
      onPlacementChange={setPlacement} visible={screen === 'try-on'} />
    {screen === 'receipt' && captured && <ReceiptScreen tattoo={currentTattoo} image={captured} placement={placement} onBack={() => navigate('try-on')} />}
  </div>
}

export default App
