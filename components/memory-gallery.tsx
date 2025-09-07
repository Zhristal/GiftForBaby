  "use client"

  import { useState } from "react"
  import { Card } from "@/components/ui/card"
  import { Button } from "@/components/ui/button"
  import { X, Heart, Camera } from "lucide-react"

  interface MediaItem {
    id: number
    type: "image" | "video"
    src: string
    alt: string
    caption: string
  }

  const mediaItems: MediaItem[] = [
    {
      id: 1,
      type: "image",
      src: "/1.jpg",   // ✅ no 'public/'
      alt: "Our first date",
      caption: "Our magical first date - I knew you were special from that very moment ❤️",
    },
    {
      id: 2,
      type: "image",
      src: "/Messenger_creation_436adba2-ab3e-46d1-b874-33f5c8e3c84d.jpeg",
      alt: "Laughing together",
      caption: "Your laugh is my favorite sound in the whole world",
    },
    {
      id: 3,
      type: "video",
      src: "/lv_0_20250907183625.mp4",   // ✅ no 'public/'
      alt: "Special moments video",
      caption: "All our beautiful moments together - each one more precious than the last",
    },
    {
      id: 4,
      type: "image",
      src: "/received_1798530177223504.jpeg",
      alt: "Sunset together",
      caption: "Watching sunsets with you never gets old",
    },
    {
      id: 5,
      type: "image",
      src: "/20250407_120514.jpg",
      alt: "Our adventure",
      caption: "Every adventure is better with you by my side",
    },
    {
      id: 6,
      type: "image",
      src: "/20250408_150316.jpg",
      alt: "Cozy moments",
      caption: "Home is wherever you are",
    },
  ]


  export default function Gallery() {
    const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null)

    const openLightbox = (media: MediaItem) => {
      setSelectedMedia(media)
    }

    const closeLightbox = () => {
      setSelectedMedia(null)
    }

    return (
      <section className="space-y-8">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <Camera className="h-8 w-8 text-white" />
            <h2 className="text-4xl md:text-5xl font-bold text-white font-serif">Our Beautiful Memories</h2>
            <Heart className="h-8 w-8 text-white animate-pulse" />
          </div>
          <p className="text-lg text-white max-w-2xl mx-auto">
            Every photo tells a story of our love, every moment captured is a treasure I hold dear
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mediaItems.map((item, index) => (
            <Card
              key={item.id}
              className="group cursor-pointer overflow-hidden bg-white/15 backdrop-blur-sm border-white/30 hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-rotate-1"
              style={{
                transform: `rotate(${(index % 2 === 0 ? 1 : -1) * (Math.random() * 3 + 1)}deg)`,
                animationDelay: `${index * 0.1}s`,
              }}
              onClick={() => openLightbox(item)}
            >
              <div className="relative aspect-square overflow-hidden">
                {item.type === "image" ? (
                  <img
                    src={item.src || "/placeholder.svg"}
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                ) : (
                  <video
                    src={item.src}
                    className="w-full h-full object-cover"
                    muted
                    loop
                    onMouseEnter={(e) => e.currentTarget.play()}
                    onMouseLeave={(e) => e.currentTarget.pause()}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-sm font-medium line-clamp-2">{item.caption}</p>
                </div>
              </div>
              <div className="p-4 bg-white/90 backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <Heart className="h-4 w-4 text-blue-900" />
                  <span className="text-sm text-blue-900 font-medium">{item.alt}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedMedia && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="relative max-w-4xl max-h-[90vh] w-full">
              <Button
                onClick={closeLightbox}
                size="icon"
                variant="secondary"
                className="absolute -top-12 right-0 z-10 bg-white/20 hover:bg-white/30 text-white border-white/20"
              >
                <X className="h-6 w-6" />
              </Button>

              <div className="bg-white rounded-lg overflow-hidden shadow-2xl">
                <div className="aspect-video">
                  {selectedMedia.type === "image" ? (
                    <img
                      src={selectedMedia.src || "/placeholder.svg"}
                      alt={selectedMedia.alt}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <video src={selectedMedia.src} controls autoPlay className="w-full h-full object-cover" />
                  )}
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="text-xl font-semibold text-foreground">{selectedMedia.alt}</h3>
                  <p className="text-muted-foreground leading-relaxed">{selectedMedia.caption}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    )
  }
