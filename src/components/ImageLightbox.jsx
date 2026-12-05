import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import "../styles/ImageLightbox.css"

const MIN_SCALE = 1
const MAX_SCALE = 5
const STEP = 1.5
const DOUBLE_TAP_SCALE = 2.5

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

// A full-screen viewer for portfolio images. Zoom with the buttons, the mouse wheel,
// a pinch, a double-click/tap or the +/- keys; drag to pan once zoomed in.
// `images` is a list of { src, alt }; `index` is the one to show.
function ImageLightbox({ images, index, onIndexChange, onClose }) {
    const dialogRef = useRef(null)
    const stageRef = useRef(null)
    const imageRef = useRef(null)
    const pointers = useRef(new Map())
    const gesture = useRef(null)
    const lastTap = useRef(0)
    const moved = useRef(false)

    const [view, setView] = useState({ scale: 1, x: 0, y: 0 })
    const viewRef = useRef(view)
    viewRef.current = view

    const image = images[index]
    const hasMany = images.length > 1
    const zoomed = view.scale > 1.01

    // Keep the image from being dragged off screen: it can move only as far as it overflows.
    const clampView = useCallback((scale, x, y) => {
        const stage = stageRef.current
        const img = imageRef.current
        if (!stage || !img) return { scale, x, y }
        const maxX = Math.max(0, (img.offsetWidth * scale - stage.clientWidth) / 2)
        const maxY = Math.max(0, (img.offsetHeight * scale - stage.clientHeight) / 2)
        return { scale, x: clamp(x, -maxX, maxX), y: clamp(y, -maxY, maxY) }
    }, [])

    // Zoom to `nextScale`, keeping the point under (clientX, clientY) still.
    const zoomTo = useCallback((nextScale, clientX, clientY) => {
        const stage = stageRef.current
        if (!stage) return
        const { scale, x, y } = viewRef.current
        const target = clamp(nextScale, MIN_SCALE, MAX_SCALE)
        const rect = stage.getBoundingClientRect()
        const px = (clientX ?? rect.left + rect.width / 2) - (rect.left + rect.width / 2)
        const py = (clientY ?? rect.top + rect.height / 2) - (rect.top + rect.height / 2)
        const ratio = target / scale
        setView(clampView(target, px - (px - x) * ratio, py - (py - y) * ratio))
    }, [clampView])

    const reset = useCallback(() => setView({ scale: 1, x: 0, y: 0 }), [])

    const go = useCallback((delta) => {
        onIndexChange((index + delta + images.length) % images.length)
    }, [index, images.length, onIndexChange])

    // Open as a modal dialog (traps focus, inerts the page), lock page scroll,
    // and hand focus back to whatever opened it on close.
    useLayoutEffect(() => {
        const dialog = dialogRef.current
        const opener = document.activeElement
        const { overflow } = document.body.style
        dialog.showModal()
        document.body.style.overflow = "hidden"
        return () => {
            if (dialog.open) dialog.close()
            document.body.style.overflow = overflow
            opener?.focus?.({ preventScroll: true })
        }
    }, [])

    useEffect(reset, [index, reset])

    // Wheel zoom needs a non-passive listener so the page doesn't scroll instead.
    useEffect(() => {
        const stage = stageRef.current
        const onWheel = (event) => {
            event.preventDefault()
            const factor = Math.exp(-event.deltaY * (event.ctrlKey ? 0.01 : 0.002))
            zoomTo(viewRef.current.scale * factor, event.clientX, event.clientY)
        }
        stage.addEventListener("wheel", onWheel, { passive: false })
        return () => stage.removeEventListener("wheel", onWheel)
    }, [zoomTo])

    const onKeyDown = (event) => {
        // Keep keys from reaching the carousel behind the dialog.
        event.stopPropagation()
        if (event.key === "+" || event.key === "=") zoomTo(viewRef.current.scale * STEP)
        else if (event.key === "-" || event.key === "_") zoomTo(viewRef.current.scale / STEP)
        else if (event.key === "0") reset()
        else if (hasMany && event.key === "ArrowLeft") go(-1)
        else if (hasMany && event.key === "ArrowRight") go(1)
        else return
        event.preventDefault()
    }

    const onPointerDown = (event) => {
        if (event.button !== 0) return
        stageRef.current.setPointerCapture(event.pointerId)
        pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
        moved.current = false
        const points = [...pointers.current.values()]
        if (points.length === 2) {
            const [a, b] = points
            gesture.current = {
                type: "pinch",
                distance: Math.hypot(a.x - b.x, a.y - b.y),
                scale: viewRef.current.scale,
            }
        } else if (points.length === 1) {
            gesture.current = {
                type: "pan",
                startX: event.clientX,
                startY: event.clientY,
                x: viewRef.current.x,
                y: viewRef.current.y,
            }
        }
    }

    const onPointerMove = (event) => {
        if (!pointers.current.has(event.pointerId)) return
        pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
        const g = gesture.current
        if (!g) return

        if (g.type === "pinch" && pointers.current.size === 2) {
            const [a, b] = [...pointers.current.values()]
            const distance = Math.hypot(a.x - b.x, a.y - b.y)
            moved.current = true
            zoomTo(g.scale * (distance / g.distance), (a.x + b.x) / 2, (a.y + b.y) / 2)
        } else if (g.type === "pan") {
            const dx = event.clientX - g.startX
            const dy = event.clientY - g.startY
            if (Math.abs(dx) + Math.abs(dy) > 4) moved.current = true
            if (viewRef.current.scale > 1) {
                setView(clampView(viewRef.current.scale, g.x + dx, g.y + dy))
            }
        }
    }

    const onPointerUp = (event) => {
        if (!pointers.current.has(event.pointerId)) return
        pointers.current.delete(event.pointerId)
        const g = gesture.current

        if (pointers.current.size === 1) {
            // One finger lifted mid-pinch: carry on panning with the other.
            const [rest] = [...pointers.current.values()]
            gesture.current = { type: "pan", startX: rest.x, startY: rest.y, x: viewRef.current.x, y: viewRef.current.y }
            return
        }
        gesture.current = null
        if (event.type === "pointercancel" || moved.current) return

        // Swipe-free tap: a quick second tap toggles zoom; a tap on the backdrop closes.
        if (g?.type === "pan") {
            const now = Date.now()
            const onImage = event.target === imageRef.current
            if (onImage && now - lastTap.current < 300) {
                lastTap.current = 0
                if (zoomed) reset()
                else zoomTo(DOUBLE_TAP_SCALE, event.clientX, event.clientY)
            } else {
                lastTap.current = onImage ? now : 0
                if (!onImage && !zoomed) onClose()
            }
        }
    }

    return (
        <dialog
            ref={dialogRef}
            className="lightbox"
            aria-label={image.alt}
            onCancel={(event) => {
                event.preventDefault()
                onClose()
            }}
            onKeyDown={onKeyDown}
        >
            <div className="lightbox-toolbar">
                <p className="lightbox-counter" aria-live="polite">
                    {hasMany ? `${index + 1} / ${images.length}` : ""}
                </p>

                <div className="lightbox-actions">
                    <button
                        type="button"
                        className="lightbox-button"
                        onClick={() => zoomTo(view.scale / STEP)}
                        disabled={view.scale <= MIN_SCALE}
                        aria-label="Zoom out"
                    >
                        <i className="fa-solid fa-magnifying-glass-minus" aria-hidden="true"></i>
                    </button>
                    <button
                        type="button"
                        className="lightbox-zoom-level"
                        onClick={reset}
                        disabled={!zoomed}
                        aria-label={`Zoom ${Math.round(view.scale * 100)}%. Reset zoom`}
                    >
                        {Math.round(view.scale * 100)}%
                    </button>
                    <button
                        type="button"
                        className="lightbox-button"
                        onClick={() => zoomTo(view.scale * STEP)}
                        disabled={view.scale >= MAX_SCALE}
                        aria-label="Zoom in"
                    >
                        <i className="fa-solid fa-magnifying-glass-plus" aria-hidden="true"></i>
                    </button>
                    <button
                        type="button"
                        className="lightbox-button lightbox-close"
                        onClick={onClose}
                        aria-label="Close image"
                        // Moving focus into the dialog when it opens is intended.
                        // eslint-disable-next-line jsx-a11y/no-autofocus
                        autoFocus
                    >
                        <i className="fa-solid fa-xmark" aria-hidden="true"></i>
                    </button>
                </div>
            </div>

            <div
                ref={stageRef}
                className={`lightbox-stage ${zoomed ? "is-zoomed" : ""}`}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
            >
                <img
                    ref={imageRef}
                    key={image.src}
                    src={image.src}
                    alt={image.alt}
                    draggable={false}
                    className="lightbox-image"
                    style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
                />
            </div>

            {hasMany && (
                <>
                    <button
                        type="button"
                        className="lightbox-button lightbox-nav lightbox-prev"
                        onClick={() => go(-1)}
                        aria-label="Previous image"
                    >
                        <i className="fa-solid fa-chevron-left" aria-hidden="true"></i>
                    </button>
                    <button
                        type="button"
                        className="lightbox-button lightbox-nav lightbox-next"
                        onClick={() => go(1)}
                        aria-label="Next image"
                    >
                        <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
                    </button>
                </>
            )}

            <p className="lightbox-hint">
                Scroll, pinch or double-click to zoom. Drag to move around.
            </p>
        </dialog>
    )
}

export default ImageLightbox
