import './App.css'
import { MainImageCarousel } from './components/MainImageCarousel'
import { TypeAnimation } from "react-type-animation";
import { WhyAromaSection } from './components/WhyAromaSection';
import { RoomsSection } from './components/RoomSection';
import { GallerySection } from './components/GallerySection';
import { LocationSection } from './components/LocationSection';
import { AmenitiesSection } from './components/AmenitiesSection';
import { BookingCTA } from './components/BookingCTA';

function App() {
  return (
    <div className="w-full">

      <section className="relative min-h-screen w-full overflow-hidden">

        <MainImageCarousel />

        <div className="absolute inset-0 bg-black/30"></div>

        <div className="absolute inset-0 flex items-center justify-center px-4 sm:px-6 md:px-12 z-10">
          <TypeAnimation
            sequence={[
              "Where comfort meets convenience for business and family stays.",
              2500,
              "",
            ]}
            wrapper="h1"
            repeat={Infinity}
            speed={60}
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-4xl font-medium leading-snug tracking-wide text-white text-center max-w-3xl"
          />
        </div>

      </section>

      <WhyAromaSection />
      <RoomsSection />
      <GallerySection />
      <LocationSection />
      <AmenitiesSection />
      <BookingCTA />
      
    </div>
  )
}

export default App