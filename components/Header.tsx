"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Play, Pause } from "lucide-react"

export default function Header() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isBronzeTheme, setIsBronzeTheme] = useState(true)
  const [currentQuote, setCurrentQuote] = useState(0)
  const audioRef = useRef<HTMLAudioElement>(null)

  const ravenclawQuotes = [
    "Wit beyond measure is man's greatest treasure. — Rowena Ravenclaw",
    "The mind is not a book, to be opened at will and examined at leisure. — Severus Snape",
    "Intelligence is the ability to adapt to change. — Stephen Hawking",
    "Curiosity is the engine of achievement. — Ken Robinson",
    "Learning never exhausts the mind. — Leonardo da Vinci",
  ]

  // Rotate quotes every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % ravenclawQuotes.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  // Handle audio playback
  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  return (
    <>
      {/* Theme Toggle */}
      <div className="fixed top-2 right-2 md:top-4 md:right-4 z-50">
        <Card className="p-2 md:p-4 bg-black/50 backdrop-blur-sm border-white/40">
          <div className="flex items-center space-x-1 md:space-x-2">
            <span className="text-xs md:text-sm font-medium text-white font-semibold">Bronze</span>
            <Switch checked={!isBronzeTheme} onCheckedChange={(checked) => setIsBronzeTheme(!checked)} />
            <span className="text-xs md:text-sm font-medium text-white font-semibold">Silver</span>
          </div>
        </Card>
      </div>

      {/* Header */}
      <header className="text-center mb-8 md:mb-12">
        <div className="flex flex-col md:flex-row items-center justify-center mb-4 md:mb-6 space-y-4 md:space-y-0">
          <div className="w-12 h-12 md:w-16 md:h-16 md:mr-4">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <circle cx="50" cy="50" r="45" fill="white" stroke="#1e40af" strokeWidth="2" />
              <path
                d="M30 40 L50 25 L70 40 L65 60 L50 70 L35 60 Z"
                fill="currentColor"
                className={`${isBronzeTheme ? "text-[#d7a24a]" : "text-[#c0c0c0]"}`}
              />
              <circle cx="50" cy="45" r="8" fill="#1e40af" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl md:text-4xl lg:text-6xl font-bold text-white mb-2 text-balance font-serif leading-tight">
              Happy Birthday, My Brilliant Ravenclaw ✨
            </h1>
            <p className="text-sm md:text-lg text-blue-100 font-sans">Where intelligence and wit shine brightest</p>
          </div>
        </div>
      </header>

      {/* Play Song Button */}
      <section className="text-center mb-8 md:mb-12">
        <Button
          onClick={toggleMusic}
          size="lg"
          className={`text-sm md:text-lg px-4 md:px-8 py-3 md:py-4 font-semibold ${isBronzeTheme ? "bg-[#d7a24a] hover:bg-[#c69236]" : "bg-[#c0c0c0] hover:bg-[#a8a8a8]"} text-white border-2 border-white/20`}
        >
          {isPlaying ? (
            <Pause className="mr-2 w-4 h-4 md:w-5 md:h-5" />
          ) : (
            <Play className="mr-2 w-4 h-4 md:w-5 md:h-5" />
          )}
          🎵 Play the Birthday Song
        </Button>
        <audio
  ref={audioRef}
  src="/Happy Birthday!!!_20250907_172114.mp3"
  onEnded={() => setIsPlaying(false)}
  loop/>

      </section>

      {/* Floating Ravenclaw Quotes */}
      <section className="mb-8 md:mb-12">
        <Card className="max-w-2xl mx-auto p-4 md:p-6 text-center bg-black/80 backdrop-blur-sm border-white/40">
          <div className="text-sm md:text-lg italic text-white transition-all duration-500 font-serif leading-relaxed">
            "{ravenclawQuotes[currentQuote]}"
          </div>
        </Card>
      </section>
    </>
  )
}
