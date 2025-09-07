"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Mic, MicOff } from "lucide-react"

export default function Cake() {
  const [candlesLit, setCandlesLit] = useState(true)
  const [isListening, setIsListening] = useState(false)
  const [isBronzeTheme, setIsBronzeTheme] = useState(true)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)

  const startListening = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder

      const audioContext = new AudioContext()
      const analyser = audioContext.createAnalyser()
      const microphone = audioContext.createMediaStreamSource(stream)
      microphone.connect(analyser)

      analyser.fftSize = 256
      const bufferLength = analyser.frequencyBinCount
      const dataArray = new Uint8Array(bufferLength)

      setIsListening(true)

      const checkAudio = () => {
        analyser.getByteFrequencyData(dataArray)
        const average = dataArray.reduce((a, b) => a + b) / bufferLength

        if (average > 50 && candlesLit) {
          blowOutCandles()
          stream.getTracks().forEach((track) => track.stop())
          setIsListening(false)
          return
        }

        if (isListening) {
          requestAnimationFrame(checkAudio)
        }
      }

      checkAudio()
    } catch (error) {
      console.error("Microphone access denied:", error)
      setIsListening(false)
    }
  }

  const stopListening = () => {
    setIsListening(false)
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop()
    }
  }

  const blowOutCandles = () => {
    setCandlesLit(false)
  }

  const relightCandles = () => {
    setCandlesLit(true)
  }

  return (
    <section className="mb-8 md:mb-12">
      <h2 className="text-xl md:text-2xl font-bold text-center mb-4 md:mb-6 text-white font-serif">
        Make a Wish, Wise One 🪄
      </h2>
      <Card className="max-w-sm md:max-w-md mx-auto p-6 md:p-8 text-center bg-black/60 backdrop-blur-sm border-white/40">
        <div className="mb-4 md:mb-6">
          <svg viewBox="0 0 200 150" className="w-full h-24 md:h-32 mx-auto">
            <rect x="50" y="80" width="100" height="50" fill="#8B4513" rx="5" />
            <rect x="40" y="60" width="120" height="20" fill="#DDA0DD" rx="10" />
            {[65, 85, 105, 125, 145].map((x, i) => (
              <g key={i}>
                <rect x={x} y="45" width="3" height="15" fill="#FFD700" />
                {candlesLit && <ellipse cx={x + 1.5} cy="42" rx="2" ry="4" fill="#FF4500" className="animate-pulse" />}
              </g>
            ))}
          </svg>
        </div>

        {candlesLit ? (
          <div className="space-y-4">
            <p className="text-white mb-4 font-medium text-sm md:text-base">Blow out the candles to make your wish Baby!!!</p>
            <div className="flex flex-col sm:flex-row gap-2 justify-center">
              <Button
                onClick={isListening ? stopListening : startListening}
                variant="outline"
                className="bg-blue-800 text-white border-blue-600 hover:bg-blue-700 text-sm md:text-base"
              >
                {isListening ? (
                  <MicOff className="w-3 h-3 md:w-4 md:h-4 mr-1" />
                ) : (
                  <Mic className="w-3 h-3 md:w-4 md:h-4 mr-1" />
                )}
                {isListening ? "Stop Listening" : "Use Microphone"}
              </Button>
              <Button
                onClick={blowOutCandles}
                className={`${isBronzeTheme ? "bg-[#d7a24a] hover:bg-[#c69236]" : "bg-[#c0c0c0] hover:bg-[#a8a8a8]"} text-white font-semibold text-sm md:text-base`}
              >
                🎂 Blow Candles
              </Button>
            </div>
            {isListening && (
              <p className="text-xs md:text-sm text-white animate-pulse font-medium">
                Listening... blow into your microphone!
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-xl md:text-2xl text-white font-bold">✨ Wish granted! ✨</div>
            <p className="text-white font-medium text-sm md:text-base">May all your dreams come true Baby ko!!!</p>
            <Button
              onClick={relightCandles}
              variant="outline"
              className="text-white bg-blue-800 border-blue-600 hover:bg-blue-700 text-sm md:text-base"
            >
              Light Candles Again
            </Button>
          </div>
        )}
      </Card>

      <footer className="text-center py-6 md:py-8 mt-8 md:mt-12">
        <p className="text-white font-medium text-sm md:text-base">Made with Magic by Your Slytherin 💚</p>
        <div className="mt-4 flex justify-center space-x-1 md:space-x-2">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="text-lg md:text-2xl animate-pulse" style={{ animationDelay: `${i * 0.5}s` }}>
           🐍
            </span>
          ))}
        </div>
      </footer>
    </section>
  )
}
