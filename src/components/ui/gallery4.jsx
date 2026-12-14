"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

const defaultData = [
  {
    id: "capstone-bangkit",
    title: "Capstone Mobile App",
    category: "MOBILE • BANGKIT ACADEMY",
    description:
      "Capstone Bangkit Academy bareng tim lintas-disiplin. Android berbasis ML fokus UX yang ramah bagi user dan model on-device.",
    href: "https://github.com",
    image: "/project-bangkit.png",
  },
  {
    id: "kajen-satu-data",
    title: "Kajen Satu Data",
    category: "E-GOV • DISKOMINFO",
    description:
      "Desain portal Satu Data Pemkab Pekalongan. Ringan, aksesibel, dan vibes-nya birokrasi modern yang gak bikin pusing.",
    href: "https://github.com",
    image: "/project-kajen.jpg",
  },
  {
    id: "idcamp-project",
    title: "IDCamp Mobile Project",
    category: "MOBILE • IDCAMP INDOSAT",
    description:
      "Bootcamp IDCamp Indosat sebagai Mobile Dev. End-to-end dari ide, arsitektur MVVM, sampai siap rilis dengan clean architecture.",
    href: "https://github.com",
    image: "/project-idcamp.png",
  },
  {
    id: "secure-sandbox",
    title: "Secure Web Sandbox",
    category: "WEB • SECURITY EXP",
    description:
      "Threat modeling, hardening header, audit dependency, plus smart contract sandbox. Web3 + security experimentation.",
    href: "https://github.com",
    image: "/project-security.jpg",
  },
];

export const Gallery4 = ({
  title = "Works & Projects.",
  description = "Kumpulan karya terpilih, arsitektur frontend, eksplorasi UI/UX, dan aplikasi mobile yang siap dieksplorasi.",
  tag = "// 003 - selected works & case studies",
  tagColor = "#38bdf8",
  items = defaultData,
}) => {
  const [carouselApi, setCarouselApi] = useState();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (!carouselApi) {
      return;
    }
    const updateSelection = () => {
      setCanScrollPrev(carouselApi.canScrollPrev());
      setCanScrollNext(carouselApi.canScrollNext());
      setCurrentSlide(carouselApi.selectedScrollSnap());
    };
    updateSelection();
    carouselApi.on("select", updateSelection);
    return () => {
      carouselApi.off("select", updateSelection);
    };
  }, [carouselApi]);

  const displayItems = items && items.length > 0 ? items : defaultData;

  return (
    <section id="works" className="py-16 sm:py-24 md:py-36 bg-[#09090b] text-white overflow-hidden relative border-t border-white/5">
      <div id="projects" className="absolute -top-20" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-16">
        <div className="mb-8 sm:mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 md:mb-14">
          <div className="flex flex-col gap-3">
            <div
              className="font-mono text-xs uppercase tracking-[0.25em] sm:tracking-[0.4em] mb-1 flex items-center gap-2"
              style={{ color: tagColor }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse shrink-0" />
              <span>{tag}</span>
            </div>
            <h2 className="font-display font-black text-4xl sm:text-6xl md:text-7xl tracking-tight text-white">
              {title}
            </h2>
            <p className="max-w-lg text-white/60 text-sm md:text-base leading-relaxed font-sans">
              {description}
            </p>
          </div>

          {/* Navigation arrow buttons */}
          <div className="flex shrink-0 gap-3 self-end md:self-auto">
            <Button
              size="icon"
              variant="outline"
              aria-label="Project sebelumnya"
              onClick={() => {
                carouselApi?.scrollPrev();
              }}
              disabled={!canScrollPrev}
              className="h-11 w-11 md:h-12 md:w-12 rounded-full bg-white/5 border-white/10 text-white hover:bg-white/15 hover:border-white/25 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              aria-label="Project berikutnya"
              onClick={() => {
                carouselApi?.scrollNext();
              }}
              disabled={!canScrollNext}
              className="h-11 w-11 md:h-12 md:w-12 rounded-full bg-white/5 border-white/10 text-white hover:bg-white/15 hover:border-white/25 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Carousel Track */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-16">
        <Carousel
          setApi={setCarouselApi}
          opts={{
            align: "start",
            loop: displayItems.length > 1,
            breakpoints: {
              "(max-width: 768px)": {
                dragFree: true,
              },
            },
          }}
        >
          <CarouselContent>
            {displayItems.map((item, index) => {
              const targetHref = item.href || item.live_url || item.repository_url;
              const hasRealUrl = Boolean(targetHref && targetHref !== '#');
              const cardBody = (
                <div className="group relative h-full min-h-[24rem] sm:min-h-[30rem] max-w-full overflow-hidden rounded-3xl border border-white/10 bg-zinc-900 shadow-2xl transition-all duration-300 hover:border-white/25 hover:shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
                  <img
                    src={item.image || item.cover_image || "/project-bangkit.png"}
                    alt={item.title}
                    className="absolute h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 h-full bg-gradient-to-t from-black via-black/55 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 flex flex-col items-start p-6 text-white md:p-8">
                    {(item.category || item.year) && (
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        {item.category && (
                          <span className="font-mono text-[10px] uppercase tracking-widest px-3 py-1 rounded-full bg-black/60 border border-white/10 backdrop-blur-md text-white/90">
                            {item.category}
                          </span>
                        )}
                        {item.year && (
                          <span className="font-mono text-[10px] text-white/60">
                            {item.year}
                          </span>
                        )}
                      </div>
                    )}

                    <div className="mb-2 font-display text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-emerald-400 transition-colors">
                      {item.title}
                    </div>

                    { (item.description || item.short_description) && (
                      <div className="mb-5 line-clamp-2 text-xs sm:text-sm text-white/75 leading-relaxed font-sans">
                        {item.description || item.short_description}
                      </div>
                    )}

                    {hasRealUrl && (
                      <div className="flex items-center text-xs font-semibold text-white/90 group-hover:text-white transition-colors">
                        <span>Lihat Detail Project</span>
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                      </div>
                    )}
                  </div>
                </div>
              );

              return (
                <CarouselItem
                  key={item.id || index}
                  className="basis-[86%] sm:basis-[360px] md:basis-[400px] lg:basis-[440px]"
                >
                  {hasRealUrl ? (
                    <a
                      href={targetHref}
                      target="_blank"
                      rel="noreferrer"
                      className="group rounded-3xl block h-full select-none"
                    >
                      {cardBody}
                    </a>
                  ) : (
                    <div className="group rounded-3xl block h-full select-none">
                      {cardBody}
                    </div>
                  )}
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>

        {/* Carousel indicator dots (44px tall touch targets) */}
        {displayItems.length > 1 && (
          <div className="mt-6 sm:mt-8 flex justify-center gap-1">
            {displayItems.map((_, index) => (
              <button
                key={index}
                type="button"
                className="min-w-[32px] min-h-[44px] flex items-center justify-center cursor-pointer"
                onClick={() => carouselApi?.scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
              >
                <span
                  className={`h-2 rounded-full transition-all duration-300 block ${
                    currentSlide === index ? "w-8 bg-white" : "w-2 bg-white/25 hover:bg-white/45"
                  }`}
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery4;
