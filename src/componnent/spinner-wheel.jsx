"use client"

import { useEffect, useRef, useState } from "react"
import { Confetti } from "./confetti"

export function SpinnerWheel({ names, winners }) {
  const canvasRef = useRef(null)
  const [isSpinning, setIsSpinning] = useState(false)
  const [rotation, setRotation] = useState(0)
  const [winner, setWinner] = useState(null)
  const [hasSpun, setHasSpun] = useState(false)
  const [showCelebration, setShowCelebration] = useState(false)
  const [pointerColor, setPointerColor] = useState("#1f2937")

  // Vibrant color palette for segments
  const colors = [
    "#EF4444", // red
    "#3B82F6", // blue
    "#10B981", // green
    "#F59E0B", // amber
    "#8B5CF6", // purple
    "#EC4899", // pink
    "#14B8A6", // teal
    "#F97316", // orange
    "#6366F1", // indigo
    "#84CC16", // lime
  ]

  const getCurrentSegmentIndex = (currentRotation) => {
    const segmentAngle = (2 * Math.PI) / names.length
    const normalizedRotation = ((currentRotation % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)

    const pointerAngle = (3 * Math.PI) / 2
    const angleAtPointer = (pointerAngle - normalizedRotation + 2 * Math.PI) % (2 * Math.PI)

    let segmentIndex = Math.floor(angleAtPointer / segmentAngle)

    const tolerance = 0.0001
    const distanceToNextSegment = (segmentIndex + 1) * segmentAngle - angleAtPointer
    if (distanceToNextSegment < tolerance) {
      segmentIndex = (segmentIndex + 1) % names.length
    }

    return segmentIndex % names.length
  }

  const drawWheel = (currentRotation) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const centerX = canvas.width / 2
    const centerY = canvas.height / 2
    const radius = Math.min(centerX, centerY) - 30
    const segmentAngle = (2 * Math.PI) / names.length

    const currentSegment = getCurrentSegmentIndex(currentRotation)
    setPointerColor(colors[currentSegment % colors.length])

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    ctx.save()
    ctx.translate(centerX, centerY)
    ctx.shadowColor = "rgba(0, 0, 0, 0.3)"
    ctx.shadowBlur = 30
    ctx.shadowOffsetX = 0
    ctx.shadowOffsetY = 10
    ctx.beginPath()
    ctx.arc(0, 0, radius, 0, 2 * Math.PI)
    ctx.fillStyle = "#ffffff"
    ctx.fill()
    ctx.restore()

    ctx.save()
    ctx.translate(centerX, centerY)
    ctx.rotate(currentRotation)

    names.forEach((name, index) => {
      const startAngle = index * segmentAngle
      const endAngle = startAngle + segmentAngle
      const color = colors[index % colors.length]

      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.arc(0, 0, radius, startAngle, endAngle)
      ctx.closePath()
      ctx.fillStyle = color
      ctx.fill()
      ctx.strokeStyle = "#ffffff"
      ctx.lineWidth = 4
      ctx.stroke()

      ctx.save()
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.arc(0, 0, radius, startAngle, endAngle)
      ctx.closePath()
      ctx.clip()
      ctx.shadowColor = "rgba(0, 0, 0, 0.2)"
      ctx.shadowBlur = 10
      ctx.shadowOffsetX = 0
      ctx.shadowOffsetY = 5
      ctx.fillStyle = color
      ctx.fill()
      ctx.restore()

      ctx.save()
      ctx.rotate(startAngle + segmentAngle / 2)
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillStyle = "#ffffff"
      ctx.font = "bold 20px sans-serif"
      ctx.shadowColor = "rgba(0, 0, 0, 0.6)"
      ctx.shadowBlur = 6
      ctx.shadowOffsetX = 2
      ctx.shadowOffsetY = 2

      const textRadius = radius * 0.7
      ctx.fillText(name, textRadius, 0)
      ctx.restore()
    })

    ctx.restore()

    const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 50)
    gradient.addColorStop(0, "#ffffff")
    gradient.addColorStop(1, "#f3f4f6")
    ctx.beginPath()
    ctx.arc(centerX, centerY, 50, 0, 2 * Math.PI)
    ctx.fillStyle = gradient
    ctx.fill()
    ctx.strokeStyle = "#d1d5db"
    ctx.lineWidth = 4
    ctx.stroke()

    ctx.save()
    ctx.translate(centerX, centerY - radius - 15)
    ctx.shadowColor = "rgba(0, 0, 0, 0.3)"
    ctx.shadowBlur = 10
    ctx.shadowOffsetX = 0
    ctx.shadowOffsetY = 5
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(-20, -30)
    ctx.lineTo(20, -30)
    ctx.closePath()
    ctx.fillStyle = pointerColor
    ctx.fill()
    ctx.strokeStyle = "#ffffff"
    ctx.lineWidth = 3
    ctx.stroke()
    ctx.restore()
  }

  useEffect(() => {
    drawWheel(rotation)
  }, [rotation, names])

  const spinWheel = () => {
    if (isSpinning || names.length === 0 || winners.length === 0) return

    setHasSpun(true)
    setIsSpinning(true)
    setWinner(null)
    setShowCelebration(false)

    const selectedWinner = winners[Math.floor(Math.random() * winners.length)]
    const winnerIndex = names.indexOf(selectedWinner)

    if (winnerIndex === -1) {
      console.error("Winner not found in names array")
      setIsSpinning(false)
      return
    }

    const segmentAngle = (2 * Math.PI) / names.length
    const winnerCenterAngle = winnerIndex * segmentAngle + segmentAngle / 2
    const pointerAngle = (3 * Math.PI) / 2
    const targetRotation = pointerAngle - winnerCenterAngle
    const currentNormalized = ((rotation % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)
    const targetNormalized = ((targetRotation % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)

    let additionalRotation = targetNormalized - currentNormalized
    if (additionalRotation < 0) {
      additionalRotation += 2 * Math.PI
    }

    const fullRotations = 8 + Math.floor(Math.random() * 5)
    const finalRotation = rotation + fullRotations * 2 * Math.PI + additionalRotation

    const duration = 6000
    const startTime = Date.now()
    const startRotation = rotation

    const animate = () => {
      const currentTime = Date.now()
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)

      const easeOut = 1 - Math.pow(1 - progress, 4)
      const currentRotation = startRotation + (finalRotation - startRotation) * easeOut

      setRotation(currentRotation)

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setRotation(finalRotation)
        setIsSpinning(false)
        setWinner(selectedWinner)
        setTimeout(() => setShowCelebration(true), 300)
      }
    }

    requestAnimationFrame(animate)
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2rem" }}>
      <div style={{ position: "relative" }}>
        {!hasSpun && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 10,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(8px)",
                border: "4px solid #3B82F6",
                borderRadius: "1rem",
                padding: "1.5rem 2rem",
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
              }}
            >
              <p style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#3B82F6", textAlign: "center" }}>
                Click to Start Spin!
              </p>
              <p style={{ fontSize: "0.875rem", color: "#6B7280", textAlign: "center", marginTop: "0.5rem" }}>
                Tap the wheel or button below
              </p>
            </div>
          </div>
        )}

        <canvas
          ref={canvasRef}
          width={600}
          height={600}
          onClick={spinWheel}
          style={{
            cursor: "pointer",
            transition: "transform 0.3s",
            filter: isSpinning ? "none" : "drop-shadow(0 20px 40px rgba(0, 0, 0, 0.15))",
          }}
          onMouseEnter={(e) => {
            if (!isSpinning) e.target.style.transform = "scale(1.05)"
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "scale(1)"
          }}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
        <button
          onClick={spinWheel}
          disabled={isSpinning}
          style={{
            fontSize: "1.25rem",
            padding: "1.75rem 3rem",
            fontWeight: "bold",
            borderRadius: "9999px",
            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
            transition: "all 0.3s",
            backgroundColor: isSpinning ? "#9CA3AF" : "#3B82F6",
            color: "white",
            border: "none",
            cursor: isSpinning ? "not-allowed" : "pointer",
          }}
          onMouseEnter={(e) => {
            if (!isSpinning) {
              e.target.style.transform = "scale(1.05)"
              e.target.style.boxShadow = "0 20px 25px -5px rgba(0, 0, 0, 0.1)"
            }
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "scale(1)"
            e.target.style.boxShadow = "0 10px 15px -3px rgba(0, 0, 0, 0.1)"
          }}
        >
          {isSpinning ? "Spinning..." : "🎯 Spin the Wheel"}
        </button>
      </div>

      {showCelebration && winner && (
        <>
          <Confetti />
          <div
            style={{
              position: "fixed",
              inset: 0,
              backgroundColor: "rgba(0, 0, 0, 0.5)",
              backdropFilter: "blur(8px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 40,
              animation: "fadeIn 0.5s",
            }}
          >
            <div
              style={{
                background: "white",
                borderRadius: "1.5rem",
                padding: "3rem",
                maxWidth: "28rem",
                width: "100%",
                margin: "0 1rem",
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                border: "4px solid #3B82F6",
                animation: "zoomIn 0.5s",
              }}
            >
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: "4rem", animation: "bounce 1s infinite", marginBottom: "1.5rem" }}>🎉</div>
                <h2 style={{ fontSize: "2.25rem", fontWeight: "bold", color: "#3B82F6", marginBottom: "1.5rem" }}>
                  Congratulations!
                </h2>
                <div style={{ marginBottom: "1.5rem" }}>
                  <p style={{ fontSize: "1.125rem", color: "#6B7280", marginBottom: "0.5rem" }}>The winner is</p>
                  <p
                    style={{
                      fontSize: "3rem",
                      fontWeight: "bold",
                      background: "linear-gradient(to right, #3B82F6, #8B5CF6, #EC4899)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      animation: "pulse 2s infinite",
                    }}
                  >
                    {winner}
                  </p>
                </div>
                <button
                  onClick={() => setShowCelebration(false)}
                  style={{
                    marginTop: "1.5rem",
                    fontSize: "1.125rem",
                    padding: "1.5rem 2rem",
                    borderRadius: "9999px",
                    backgroundColor: "#3B82F6",
                    color: "white",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: "600",
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
