import { Button } from "@/components/ui/button";
import Image from "next/image";

export function HeroSection() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-cover bg-center"
      style={{ backgroundImage: "url('div.hero-background-image-1.png')" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-8 ">
          <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Transforming <span className="text-orange-500">Spaces</span> Into
            Dreams
          </h1>

          <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
            We create stunning, functional interior designs that reflect your
            personality and enhance your lifestyle. Every space tells a story,
            let us help you tell yours.
          </p>

          <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 text-lg rounded-lg font-medium">
            Start Project
          </Button>          
        </div>

        {/* Right Image */}
        <div className="relative">
          <img
            src="/img12.png"
            alt="Modern interior design"
            className="w-full h-[600px] object-cover rounded-2xl shadow-2xl"
          />
          {/* Trusted Partner Badge */}
            <div
            className="absolute bottom-1 lg:right-40 sm:right-20 md:right-60 w-fit z-10 transform translate-y-1/2 shadow-lg animate-bounce"
            style={{ animationDuration: "2s" }}
            >
            <div className="flex items-center bg-white p-6 rounded-2xl shadow-lg space-x-4">
              <div className="w-14 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                <Image
                src="/images/Frame.svg"
                alt="Modern interior design"
                width={20}
                height={20}
                style={{ objectFit: "contain" }}
              />
              </div>
              <div>
              <div className="flex items-center space-x-1 font-semibold text-gray-900">
                <span>Trusted</span>
                <span>Partner</span>
              </div>
              <div className="text-sm text-gray-600 whitespace-nowrap">
                Construction &amp; Finishing
              </div>
              </div>
            </div>
            </div>
        </div>
      </div>
    </section>
  );
}
