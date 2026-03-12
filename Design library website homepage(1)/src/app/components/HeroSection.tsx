import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-[#2ECC71] to-[#1A3C34] py-24 px-8">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-16">
        {/* Left side - Text (60%) */}
        <div className="flex-[6]">
          <h1 className="text-6xl leading-tight text-white mb-6 font-bold">
            Find the books you need with ease
          </h1>
          <p className="text-xl text-white/90 leading-relaxed">
            Access thousands of academic resources and fiction favorites in one curated archive.
          </p>
        </div>

        {/* Right side - Image (40%) */}
        <div className="flex-[4] flex justify-center">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1656266724376-d8c5afed26d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFja2VkJTIwYm9va3MlMjBpbGx1c3RyYXRpb24lMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NzA4Njc3MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Stacked books illustration"
            className="w-full max-w-md h-auto object-contain drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
