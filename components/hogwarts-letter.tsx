"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sparkles, Feather } from "lucide-react"

export default function Letter() {
  const [isOpened, setIsOpened] = useState(false)

  const openLetter = () => {
    setIsOpened(true)
  }

  return (
    <section className="space-y-8">
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <Feather className="h-8 w-8 text-white animate-eagle-soar" />
          <h2 className="text-4xl md:text-5xl font-bold text-white animate-ravenclaw-glow font-serif">
            A Letter from Hogwarts
          </h2>
          <Sparkles className="h-8 w-8 text-yellow-300 animate-bronze-shimmer" />
        </div>
        <p className="text-lg text-white max-w-2xl mx-auto">
          An official letter has arrived by eagle post from the wisest house...
        </p>
      </div>

      <div className="flex justify-center">
        <div className="relative">
          <div
            className={`relative transition-all duration-1000 ease-in-out ${
              isOpened ? "transform -translate-y-4" : ""
            }`}
          >
            <div className="w-80 h-56 bg-gradient-to-br from-amber-50 via-yellow-50 to-amber-100 border-2 border-amber-400 rounded-lg shadow-2xl relative overflow-hidden">
              {/* Parchment texture overlay */}
              <div
                className="absolute inset-0 opacity-30 bg-gradient-to-br from-amber-100 to-yellow-100"
                style={{
                  backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(139, 69, 19, 0.1) 2px, rgba(139, 69, 19, 0.1) 4px)`,
                }}
              />

              {/* Envelope flap with wax seal area */}
              <div
                className={`absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-yellow-100 to-amber-200 border-b-2 border-amber-500 transition-all duration-1000 ease-in-out origin-top shadow-inner ${
                  isOpened ? "transform -rotate-180 translate-y-full" : ""
                }`}
                style={{
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                }}
              />

              {/* Envelope body */}
              <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-br from-amber-50 to-yellow-100" />

              {/* Hogwarts wax seal */}
              <div
                className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
                  isOpened ? "opacity-0 scale-0" : "opacity-100 scale-100"
                }`}
              >
                <div className="w-20 h-20 bg-gradient-to-br from-red-700 to-red-900 rounded-full flex items-center justify-center shadow-2xl border-4 border-red-800 animate-ravenclaw-glow">
                  <div className="text-yellow-200 text-center leading-tight">
                    <div className="text-2xl mb-1">🏰</div>
                    <div className="text-[10px] font-bold tracking-wider">HOGWARTS</div>
                  </div>
                </div>
              </div>

              {/* Click prompt */}
              {!isOpened && (
                <Button
                  onClick={openLetter}
                  variant="ghost"
                  className="absolute inset-0 w-full h-full bg-transparent hover:bg-black/5 text-transparent hover:text-amber-900 transition-all duration-300"
                >
                  <span className="text-sm font-medium">Break the Seal</span>
                </Button>
              )}
            </div>
          </div>

          <div
            className={`absolute top-0 left-1/2 transform -translate-x-1/2 transition-all duration-1000 ease-out ${
              isOpened
                ? "translate-y-0 opacity-100 scale-100"
                : "translate-y-full opacity-0 scale-95 pointer-events-none"
            }`}
          >
            <Card className="w-96 bg-gradient-to-br from-yellow-50 via-amber-50 to-yellow-100 border-4 border-amber-400 shadow-2xl animate-parchment-unfold">
              <div
                className="p-8 space-y-6 relative"
                style={{
                  backgroundImage: `
                    linear-gradient(90deg, transparent 0%, transparent calc(100% - 2px), #cd7f32 calc(100% - 2px), #cd7f32 100%),
                    repeating-linear-gradient(transparent, transparent 26px, rgba(15, 52, 96, 0.2) 26px, rgba(15, 52, 96, 0.2) 27px),
                    radial-gradient(circle at 10% 20%, rgba(15, 52, 96, 0.05) 0%, transparent 50%),
                    radial-gradient(circle at 90% 80%, rgba(205, 127, 50, 0.05) 0%, transparent 50%)
                  `,
                  backgroundSize: "100% 27px, 100% 27px, 100% 100%, 100% 100%",
                }}
              >
                {/* Hogwarts Header */}
                <div className="text-center border-b-4 border-primary pb-6">
                  <div className="text-4xl mb-3 animate-eagle-soar">🏰</div>
                  <h3 className="text-2xl font-bold text-primary mb-2" style={{ fontFamily: "Cinzel, serif" }}>
                    HOGWARTS SCHOOL
                  </h3>
                  <p className="text-base text-muted-foreground font-semibold tracking-wide">
                    of Witchcraft and Wizardry
                  </p>

                  {/* House crests with Ravenclaw highlighted */}
                  <div className="flex items-center justify-center gap-6 mt-4 p-3 bg-gradient-to-r from-blue-50 to-bronze-50 rounded-lg border-2 border-primary/20">
                    <div className="text-center opacity-60">
                      <div className="text-lg">🦁</div>
                      <span className="text-xs text-red-600 font-medium">Gryffindor</span>
                    </div>
                    <div className="text-center bg-primary/10 px-3 py-2 rounded-lg border-2 border-primary animate-ravenclaw-glow">
                      <div className="text-xl">🦅</div>
                      <span className="text-sm text-primary font-bold">Ravenclaw</span>
                    </div>
                    <div className="text-center opacity-60">
                      <div className="text-lg">🐍</div>
                      <span className="text-xs text-green-600 font-medium">Slytherin</span>
                    </div>
                    <div className="text-center opacity-60">
                      <div className="text-lg">🦡</div>
                      <span className="text-xs text-yellow-600 font-medium">Hufflepuff</span>
                    </div>
                  </div>
                </div>

                {/* Letter content */}
                <div className="space-y-5 text-gray-800 leading-relaxed">
                  <p className="text-lg font-semibold text-gray-900" style={{ fontFamily: "serif" }}>
                    <strong>Dear Brilliant Witch,</strong>
                  </p>

                  <p className="text-base text-gray-800" style={{ fontFamily: "serif" }}>
                    We are pleased to inform you that you have been accepted into the most exclusive house of all - the
                    House of My Heart. Your intelligence, wit, and wisdom rival that of Rowena Ravenclaw herself.
                  </p>

                  <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-primary">
                    <p className="text-base italic text-primary font-medium" style={{ fontFamily: "serif" }}>
                      "Wit beyond measure is man's greatest treasure" - Rowena Ravenclaw
                    </p>
                  </div>

                  <p className="text-base text-gray-800" style={{ fontFamily: "serif" }}>
                    Like the bronze and blue that adorn Ravenclaw Tower, you bring both warmth and tranquility to my
                    world. Your mind soars as high as any eagle, and your heart holds wisdom deeper than the Room of
                    Requirement.
                  </p>

                  <p className="text-base text-gray-800" style={{ fontFamily: "serif" }}>
                    On this most magical day of your birth, I cast the strongest spell I know - a love charm that will
                    last for all eternity. No amount of Felix Felicis could make me luckier than I am to have you.
                  </p>

                  <div className="bg-bronze-50 p-4 rounded-lg border border-secondary">
                    <p className="text-base text-center font-semibold text-gray-800" style={{ fontFamily: "serif" }}>
                      You are my greatest treasure, my wisest counsel, my eternal love.
                    </p>
                  </div>
                </div>

                {/* Signature */}
                <div className="text-center space-y-3 border-t-4 border-secondary pt-6">
                  <p className="text-lg font-semibold text-primary" style={{ fontFamily: "Cinzel, serif" }}>
                    Forever Your Devoted Wizard,
                  </p>
                  <div className="flex items-center justify-center gap-2">
                    <Sparkles className="h-5 w-5 text-secondary animate-bronze-shimmer" />
                    <p className="text-xl font-bold text-secondary" style={{ fontFamily: "Cinzel, serif" }}>
                      Your Loving Partner
                    </p>
                    <Sparkles className="h-5 w-5 text-secondary animate-bronze-shimmer" />
                  </div>
                </div>

                {/* Magical decorations */}
                <div className="absolute top-4 right-4 opacity-40">
                  <div className="text-2xl animate-eagle-soar">🦅</div>
                </div>
                <div className="absolute bottom-6 left-4 opacity-40">
                  <div className="text-lg animate-windy-float" style={{ animationDelay: "1s" }}>
                    🪄
                  </div>
                </div>
                <div className="absolute top-1/3 right-2 opacity-30">
                  <div className="text-sm animate-bronze-shimmer" style={{ animationDelay: "2s" }}>
                    ⚡
                  </div>
                </div>
                <div className="absolute bottom-1/3 left-2 opacity-30">
                  <div className="text-xs animate-sparkle" style={{ animationDelay: "1.5s" }}>
                    ✨
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
