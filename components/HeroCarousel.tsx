"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { heroSlides } from "@/constants/hero";

const sceneSizes = "(max-aspect-ratio: 4/3) 133vh, 100vw";
const slideTime = 6000;

export default function HeroCarousel() {
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [playing, setPlaying] = useState(true);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 2000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((current) => (current + 1) % heroSlides.length);
    }, slideTime);
    return () => window.clearInterval(timer);
  }, [playing, active]);

  function show(index: number) {
    setLoaded(true);
    setActive((index + heroSlides.length) % heroSlides.length);
  }

  function endSwipe(x: number, y: number) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const across = x - start.x;
    if (Math.abs(across) < 40 || Math.abs(across) < Math.abs(y - start.y)) return;
    show(active + (across < 0 ? 1 : -1));
  }

  const slides = loaded ? heroSlides : heroSlides.slice(0, 1);

  return (
    <div
      className="hero"
      role="group"
      aria-roledescription="carousel"
      aria-label="Photos of the homestay"
      onTouchStart={(event) => {
        touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
      }}
      onTouchEnd={(event) => endSwipe(event.changedTouches[0].clientX, event.changedTouches[0].clientY)}
    >
      <div className="hero-scene">
        {slides.map((slide, index) => (
          <div key={slide.name} className={`hero-slide hero-${slide.name}`} data-active={index === active} aria-hidden={index !== active}>
            <Image src={slide.photo} alt={slide.alt} fill priority={index === 0} loading={index === 0 ? undefined : "eager"} sizes={sceneSizes} />
            <div className="hero-tone" />
          </div>
        ))}
        {heroSlides.map((slide, index) => {
          const Title = index === 0 ? "h1" : "p";
          return (
            <Title key={slide.name} className="hero-title" data-active={index === active} aria-hidden={index !== active}>
              <span className="hero-lead">{slide.lead} </span>
              <span className="hero-place">
                {slide.title[0]} <span>{slide.title[1]}</span>
              </span>
            </Title>
          );
        })}
        {slides.map((slide, index) =>
          slide.front ? (
            <div key={slide.name} className={`hero-slide hero-front hero-${slide.name}`} data-active={index === active}>
              <Image src={slide.front} alt="" fill priority={index === 0} loading={index === 0 ? undefined : "eager"} sizes={sceneSizes} />
            </div>
          ) : null,
        )}
        <p className="hero-reflection" data-active={active === 0} aria-hidden="true">
          {heroSlides[0].title[0]} <span>{heroSlides[0].title[1]}</span>
        </p>
      </div>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id="ripple" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.004 0.03" numOctaves="1" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="18" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <p className="hero-line">Come for the coast, stay for the feeling</p>
      <div className="hero-controls">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.name}
            type="button"
            className="hero-dot"
            aria-label={`Show ${slide.label}`}
            aria-current={index === active}
            onClick={() => show(index)}
          />
        ))}
        <button type="button" className="hero-pause" aria-label={playing ? "Pause the photos" : "Play the photos"} onClick={() => setPlaying(!playing)}>
          {playing ? <Pause size={18} strokeWidth={1.75} aria-hidden="true" /> : <Play size={18} strokeWidth={1.75} aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
