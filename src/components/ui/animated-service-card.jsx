import * as React from "react";
import { motion, useInView } from "framer-motion";
import { Palette, Code, Video, Layout } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export const ServiceCard = ({ service, index }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.1,
      },
    },
  };

  const Icon = service.icon || Palette;

  return (
    <motion.div
      variants={cardVariants}
      className={cn(
        "relative flex min-h-[340px] sm:min-h-[420px] md:h-[460px] w-full flex-col justify-between overflow-hidden rounded-3xl sm:rounded-[2rem] p-6 sm:p-8 border transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl group",
        service.gradient || "bg-gradient-to-br from-white via-slate-50 to-slate-100 border-black/10 shadow-md text-black"
      )}
    >
      {/* Top Card Content */}
      <div className="z-10 flex flex-col items-start text-left">
        <span className="mb-6 font-mono text-xs uppercase tracking-widest text-black/60 px-3.5 py-1.5 rounded-full bg-black/5 border border-black/10 backdrop-blur-md">
          ( {service.number} )
        </span>
        <div className="w-14 h-14 rounded-2xl bg-black/5 border border-black/10 flex items-center justify-center text-black mb-auto shadow-sm group-hover:scale-110 transition-transform">
          <Icon className="h-7 w-7" />
        </div>
      </div>

      {/* Bottom Text Content */}
      <div className="z-10">
        <h3 className="mb-2.5 font-display text-2xl font-black uppercase tracking-tight text-black">
          {service.title}
        </h3>
        <p className="text-sm text-black/70 leading-relaxed font-sans">{service.description}</p>

        {service.tags && service.tags.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {service.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-[11px] font-mono tracking-wider bg-black/5 text-black/80 border border-black/10 font-semibold"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Subtle overlay for better contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-transparent pointer-events-none" />
    </motion.div>
  );
};

export const ServiceCarousel = ({ services = [] }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <div className="w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-16">
      <Carousel
        ref={ref}
        opts={{
          align: "start",
          loop: true,
        }}
        className="relative"
      >
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ staggerChildren: 0.1 }}
        >
          <CarouselContent>
            {services.map((service, index) => (
              <CarouselItem key={index} className="basis-[86%] sm:basis-1/2 lg:basis-1/3">
                <div className="py-2 pr-1">
                  <ServiceCard service={service} index={index} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </motion.div>

        {/* Carousel Prev & Next Controls */}
        <div className="flex items-center justify-end gap-3 mt-6 sm:mt-8">
          <CarouselPrevious className="static translate-y-0 h-11 w-11 rounded-full bg-black/5 hover:bg-black/10 text-black border border-black/10 hover:border-black/20 shadow-sm transition-all cursor-pointer" />
          <CarouselNext className="static translate-y-0 h-11 w-11 rounded-full bg-black/5 hover:bg-black/10 text-black border border-black/10 hover:border-black/20 shadow-sm transition-all cursor-pointer" />
        </div>
      </Carousel>
    </div>
  );
};

export default ServiceCarousel;
