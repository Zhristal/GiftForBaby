"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sparkles, Feather } from "lucide-react"

export default function Letter() {
  const [isOpened, setIsOpened] = useState(false)

  const openLetter = () => {
    setIsOpened(true)
  }

  return (
    <section className="space-y-6 md:space-y-8">
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <Feather className="h-6 w-6 md:h-8 md:w-8 text-white animate-pulse" />
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white" style={{ fontFamily: "serif" }}>
            A Letter from Slytherin
          </h2>
          <Sparkles className="h-6 w-6 md:h-8 md:w-8 text-whrite-300 animate-pulse" />
        </div>
        <p className="text-sm md:text-lg text-white max-w-2xl mx-auto">
          An official letter has arrived by eagle post from the ambitious house...
        </p>
      </div>

      <div className="flex justify-center px-4 md:px-0">
        <div className="relative">
          <div
            className={`relative transition-all duration-1000 ease-in-out ${
              isOpened ? "transform -translate-y-4" : ""
            }`}
          >
            <div className="w-72 h-48 md:w-80 md:h-56 bg-gradient-to-br from-green-50 via-yellow-50 to-geeen-100 border-2 border-green-400 rounded-lg shadow-2xl relative overflow-hidden">
              {/* Parchment texture overlay */}
              <div
                className="absolute inset-0 opacity-30 bg-gradient-to-br from-amber-100 to-green-100"
                style={{
                  backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(139, 69, 19, 0.1) 2px, rgba(139, 69, 19, 0.1) 4px)`,
                }}
              />

              {/* Envelope flap with wax seal area */}
              <div
                className={`absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-green-100 to-green-200 border-b-2 border-green-500 transition-all duration-1000 ease-in-out origin-top shadow-inner ${
                  isOpened ? "transform -rotate-180 translate-y-full" : ""
                }`}
                style={{
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                }}
              />

              {/* Envelope body */}
              <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-br from-amber-50 to-green-100" />

              {/* Hogwarts wax seal */}
              <div
                className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
                  isOpened ? "opacity-0 scale-0" : "opacity-100 scale-100"
                }`}
              >
                <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-silver-700 to-silver-900 rounded-full flex items-center justify-center shadow-2xl border-4 border-silver-800">
                  <div className="text-green-500 text-center leading-tight">
                    <div className="text-xl md:text-2xl mb-1">🐍</div>
                    <div className="text-[8px] md:text-[10px] font-bold tracking-wider">SLYTHERIN</div>
                  </div>
                </div>
              </div>

              {!isOpened && (
                <Button
                  onClick={openLetter}
                  variant="ghost"
                  className="absolute inset-0 w-full h-full bg-transparent hover:bg-black/5 text-transparent hover:text-gray-800 transition-all duration-300"
                >
                  <span className="text-xs md:text-sm font-medium">Break the Seal</span>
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
            <div className="w-80 md:w-96 bg-yellow-50 border-4 border-amber-400 shadow-2xl rounded-lg overflow-hidden">
              <div
                className="p-6 md:p-8 space-y-4 md:space-y-6 relative bg-yellow-50"
                style={{
                  backgroundColor: "#fefce8", // Explicit solid background color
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
                <div
                  className="text-center border-b-4 border-green-800 pb-4 md:pb-6 p-4 rounded-lg"
                 
                >
                  <div className="text-3xl md:text-4xl mb-3">🐍</div>
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "serif" }}>
                    SLYTHERIN HOUSE
                  </h3>
                  <p className="text-sm md:text-base text-gray-800 font-semibold tracking-wide">
                    Cunning, Resourcefulness, Loyalty
                  </p>

                  {/* House crests with Ravenclaw highlighted */}
                  <div
                    className="flex items-center justify-center gap-3 md:gap-6 mt-4 p-3 rounded-lg border-2 border-green-800/20"
                    style={{ backgroundColor: "#dbeafe" }}
                  >
                    <div className="text-center opacity-60">
                      <div className="text-sm md:text-lg">🦁</div>
                      <span className="text-[10px] md:text-xs text-red-600 font-medium">Gryffindor</span>
                    </div>
                    <div className="text-center opacity-60">
                      <div className="text-sm md:text-lg">🦅</div>
                      <span className="text-[10px] md:text-xs text-blue-800 font-medium">Ravenclaw</span>
                    </div>
                <div
                      className="text-center px-2 md:px-3 py-2 rounded-lg border-2 border-green-600"
                      style={{ backgroundColor: "rgba(30, 58, 138, 0.1)" }}
                    >
                      <div className="text-lg md:text-xl">🐍</div>
                      <span className="text-xs md:text-sm text-green-600 font-bold">Slytherin</span>
                    </div>
          
                    <div className="text-center opacity-60">
                      <div className="text-sm md:text-lg">🦡</div>
                      <span className="text-[10px] md:text-xs text-yellow-600 font-medium">Hufflepuff</span>
                    </div>
                  </div>
                </div>

                {/* Letter content */}
                <div
                  className="space-y-4 md:space-y-5 leading-relaxed p-4 rounded-lg"
                 
                >
                  <p className="text-base md:text-lg font-semibold text-gray-900" style={{ fontFamily: "serif" }}>
                    <strong className="text-gray-900">My Dearest Angel,</strong>
                  </p>

                  <p className="text-sm md:text-base text-gray-900" style={{ fontFamily: "serif" }}>
                    Hello Baby!!! Happy Birthday Mahal Ko!!! Sowwy po ito pa lang yung afford kong gift hehe. Bawi po si dada pag may work na, pupuntahan ko po ikaw dyan. I-cecelebrate natin yung birthday mo and Holidays nang mag kasama. Mahal na mahal ko po ikaw Baby ko.
                  </p>

                  <div
                    className="p-3 md:p-4 rounded-lg border-l-4 border-blue-800"
                    style={{ backgroundColor: "#dbeafe" }}
                  >
                    <p
                      className="text-sm md:text-base italic text-gray-900 font-medium"
                      style={{ fontFamily: "serif" }}
                    >
                      "Wit beyond measure is man's greatest treasure" - Rowena Ravenclaw
                    </p>
                  </div>

                  <p className="text-sm md:text-base text-gray-900" style={{ fontFamily: "serif" }}>
                    Like the bronze and blue that adorn Ravenclaw Tower, you bring both warmth and tranquility to my
                    world. Your mind soars as high as any eagle, and your heart holds wisdom deeper than the Room of
                    Requirement.
                  </p>

                  <p className="text-sm md:text-base text-gray-900" style={{ fontFamily: "serif" }}>
                    On this most magical day of your birth, I cast the strongest spell I know. A love charm that will
                    last for all eternity. No amount of Felix Felicis could make me luckier than I am to have you. I will forever be greatful to Tita for giving me a chance to meet you Baby. 
                  </p>

                  <div className="p-3 md:p-4 rounded-lg border border-green-800" >
                    <p
                      className="text-sm md:text-base text-center font-semibold text-gray-900"
                      style={{ fontFamily: "serif" }}
                    >
                      You are my greatest treasure, my wisest counsel, my eternal love. I'll treasure every second of our love. I'll never take you for granted my Baby.
                    </p>
                  </div>
                </div>

                {/* Signature */}
                <div
                  className="text-center space-y-3 border-t-4 border-green-800 pt-4 md:pt-6 p-4 rounded-lg"
                  
                >
                  <p className="text-base md:text-lg font-semibold text-green-800" style={{ fontFamily: "serif" }}>
                    Forever Your Devoted Wizard,
                  </p>
                  <div className="flex items-center justify-center gap-2">
                    
                    <p className="text-lg md:text-xl font-bold text-green-800" style={{ fontFamily: "serif" }}>
                     Zeus
                    </p>
                    
                  </div>
                </div>

                {/* Magical decorations */}
                <div className="absolute top-4 right-4 opacity-40">
                  <div className="text-xl md:text-2xl">🦅</div>
                </div>
                <div className="absolute bottom-6 left-4 opacity-40">
                  <div className="text-base md:text-lg">🪄</div>
                </div>
                <div className="absolute top-1/3 right-2 opacity-30">
                  <div className="text-xs md:text-sm">⚡</div>
                </div>
                <div className="absolute bottom-1/3 left-2 opacity-30">
                  <div className="text-xs">🐍</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
