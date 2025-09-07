"use client";

import Header from "@/components/Header"
import Gallery from "@/components/Gallery"
import Letter from "@/components/Letter"
import Cake from "@/components/Cake"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Floating Ravenclaw Emblems */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Left side floating emblems */}
        <div
          className="absolute left-2 md:left-8 top-1/4 w-8 h-8 md:w-16 md:h-16 opacity-30 animate-bounce"
          style={{ animationDelay: "0s", animationDuration: "6s" }}
        >
          <img
            src="/ravenclaw-emblem.jpg"
            alt="Ravenclaw Crest"
            className="w-full h-full object-contain filter brightness-75"
            onError={(e) => {
              e.currentTarget.style.display = "none"
              e.currentTarget.nextElementSibling?.classList.remove("hidden")
            }}
          />
          <svg viewBox="0 0 100 100" className="w-full h-full text-blue-300 hidden">
            <circle cx="50" cy="50" r="45" fill="currentColor" />
            <path d="M30 40 L50 25 L70 40 L65 60 L50 70 L35 60 Z" fill="#d7a24a" />
            <circle cx="50" cy="45" r="8" fill="white" />
          </svg>
        </div>
        <div
          className="absolute left-1 md:left-4 top-2/3 w-6 h-6 md:w-12 md:h-12 opacity-25 animate-bounce"
          style={{ animationDelay: "2s", animationDuration: "8s" }}
        >
          <img
            src="/ravenclaw-emblem.jpg"
            alt="Ravenclaw Crest"
            className="w-full h-full object-contain filter brightness-75"
            onError={(e) => {
              e.currentTarget.style.display = "none"
              e.currentTarget.nextElementSibling?.classList.remove("hidden")
            }}
          />
          <svg viewBox="0 0 100 100" className="w-full h-full text-blue-200 hidden">
            <circle cx="50" cy="50" r="45" fill="currentColor" />
            <path d="M30 40 L50 25 L70 40 L65 60 L50 70 L35 60 Z" fill="#d7a24a" />
            <circle cx="50" cy="45" r="8" fill="white" />
          </svg>
        </div>

        {/* Right side floating emblems */}
        <div
          className="absolute right-2 md:right-8 top-1/3 w-7 h-7 md:w-14 md:h-14 opacity-30 animate-bounce"
          style={{ animationDelay: "1s", animationDuration: "7s" }}
        >
          <img
            src="/ravenclaw-emblem.jpg"
            alt="Ravenclaw Crest"
            className="w-full h-full object-contain filter brightness-75"
            onError={(e) => {
              e.currentTarget.style.display = "none"
              e.currentTarget.nextElementSibling?.classList.remove("hidden")
            }}
          />
          <svg viewBox="0 0 100 100" className="w-full h-full text-blue-300 hidden">
            <circle cx="50" cy="50" r="45" fill="currentColor" />
            <path d="M30 40 L50 25 L70 40 L65 60 L50 70 L35 60 Z" fill="#d7a24a" />
            <circle cx="50" cy="45" r="8" fill="white" />
          </svg>
        </div>
        <div
          className="absolute right-1 md:right-6 top-3/4 w-5 h-5 md:w-10 md:h-10 opacity-25 animate-bounce"
          style={{ animationDelay: "3s", animationDuration: "9s" }}
        >
          <img
            src="/ravenclaw-emblem.jpg"
            alt="Ravenclaw Crest"
            className="w-full h-full object-contain filter brightness-75"
            onError={(e) => {
              e.currentTarget.style.display = "none"
              e.currentTarget.nextElementSibling?.classList.remove("hidden")
            }}
          />
          <svg viewBox="0 0 100 100" className="w-full h-full text-blue-200 hidden">
            <circle cx="50" cy="50" r="45" fill="currentColor" />
            <path d="M30 40 L50 25 L70 40 L65 60 L50 70 L35 60 Z" fill="#008109ff" />
            <circle cx="50" cy="45" r="8" fill="white" />
          </svg>
        </div>
      </div>

      <div className="absolute inset-0">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 py-4 md:py-8 relative z-10">
        <section className="mb-12 md:mb-20">
          <Header />
        </section>

        <section className="mb-16 md:mb-24">
          <Gallery />
        </section>

        <div className="space-y-16 md:space-y-32">
          <section className="flex justify-center">
            <div className="w-full max-w-2xl px-2 md:px-0">
              <Letter />
            </div>
          </section>

          {/* EDITABLE GAP BETWEEN LETTER AND CAKE */}
          {/* 
            To adjust the spacing between the letter and cake sections:
            - Mobile: Change "h-64" (256px)
            - Tablet: Change "md:h-[800px]" (800px) 
            - Desktop: Change "lg:h-[1600px]" (1600px)
            
            Examples:
            - Smaller gap: h-32 md:h-[400px] lg:h-[800px]
            - Larger gap: h-80 md:h-[1000px] lg:h-[2000px]
          */}
          <div className="h-64 md:h-[800px] lg:h-[1000px]"></div>

          <section className="flex justify-center">
            <div className="w-full max-w-xl px-2 md:px-0">
              <Cake />
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
