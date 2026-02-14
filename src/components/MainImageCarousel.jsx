import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

import lobby from "../assets/new_lobby.jpeg"
import reception_updated from "../assets/new_reception.jpeg"
import room from "../assets/room.jpeg"

const images = [reception_updated, lobby, room]

export function MainImageCarousel() {
  const autoplay = React.useRef(
    Autoplay({
      delay: 3000,
      stopOnInteraction: false,
    })
  )

  return (
    <Carousel
      opts={{ loop: true }}
      plugins={[autoplay.current]}
      className="w-full"
      onMouseEnter={() => autoplay.current.stop()}
      onMouseLeave={() => autoplay.current.reset()}
    >
      <CarouselContent>
        {images.map((src, index) => (
          <CarouselItem key={index}>
            <Card className="border-0 rounded-none">
              <CardContent className="p-0 relative">

                <img
                  src={src}
                  alt={`slide-${index}`}
                  className="
                    w-full 
                    h-[70vh] 
                    sm:h-[80vh] 
                    md:h-screen 
                    object-cover
                  "
                />

                <div className="absolute inset-0 bg-black/20"></div>

              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>

      <CarouselPrevious className="hidden md:flex left-6 text-white bg-black/40 hover:bg-black/60 border-none" />
      <CarouselNext className="hidden md:flex right-6 text-white bg-black/40 hover:bg-black/60 border-none" />
    </Carousel>
  )
}
