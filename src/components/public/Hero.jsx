import { useReveal } from '../../hooks/useInView'

export default function Hero() {
  const ref = useReveal()

  return (
    <section 
      className="relative min-h-[100svh] lg:h-[100svh] lg:min-h-[540px] flex items-center pt-24 pb-6 lg:pt-[88px] lg:pb-6 overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/hero_interior_bg.png')" }}
      ref={ref}
    >
      {/* Top Shadow for Navbar Visibility */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/20 to-transparent pointer-events-none"></div>

      <div className="relative z-10 w-full flex justify-start">
        
        {/* Left: Content */}
        {/* Spacing and type scale with screen height on desktop so the whole card fits in one screen */}
        <div className="w-[88%] sm:w-[75%] lg:w-[62%] text-left bg-white/40 backdrop-blur-xl px-5 md:px-12 py-7 md:py-12 lg:py-[clamp(1.75rem,6vh,4rem)] rounded-r-[32px] md:rounded-r-[40px] border border-l-0 border-white/60 shadow-2xl flex flex-col justify-center">
          <h1 className="font-serif text-[1.75rem] md:text-5xl lg:text-[clamp(2.25rem,7vh,3.75rem)] text-forest-800 mb-3 md:mb-4 lg:mb-[clamp(0.75rem,2.5vh,1.5rem)] reveal d-100 leading-[1.1] tracking-tight">
            Electrical Contracting
            <span className="block italic font-normal text-forest-800 drop-shadow-sm">& Maintenance Solutions</span>
          </h1>
          <p className="text-forest-800/80 text-sm md:text-base font-sans mb-5 md:mb-6 lg:mb-[clamp(1rem,3vh,2rem)] reveal d-200 max-w-md leading-relaxed">
            <strong className="text-pastelBrown-800 text-lg md:text-2xl font-bold">30+ years</strong> of trusted electrical work across Mumbai, for homes, housing societies and businesses.
          </p>

          <div className="flex flex-wrap justify-start gap-4 reveal d-300">
            <a href="/contact" className="btn-underline text-[9px]">
              Book a Service
            </a>
            <a 
              href="https://www.google.com/maps/search/?api=1&query=R+K+Electricals&query_place_id=ChIJrfSciiWx5zsR2Ktjso6Q7D0" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-underline text-pastelBrown-800 after:bg-pastelBrown-800 text-[9px]"
            >
              Visit Our Shop
            </a>
          </div>

          <div className="mt-5 md:mt-6 lg:mt-[clamp(1rem,3vh,2rem)] reveal d-400">
            <a
              href="https://wa.me/919920249933?text=I%20need%20immediate%20electrical%20service.%0A%0A*Name:*%20%0A*Phone:*%20"
              className="inline-flex items-center justify-center bg-forest-900/70 backdrop-blur-md border border-white/20 text-white px-6 py-3 md:px-10 md:py-4 lg:py-[clamp(0.875rem,2.2vh,1.25rem)] font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs hover:bg-forest-900/80 hover:scale-105 transition-all duration-300 shadow-[0_8px_30px_rgb(0,0,0,0.2)] rounded-full"
            >
              Request Immediate Service
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}
