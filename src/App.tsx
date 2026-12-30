import React, { useEffect, useState } from 'react';
import {
  SELECTED_MODELS,
  SELECTED_MODELS_ROW2,
  SELECTED_MODELS_ROW3,
  SELECTED_MODELS_ROW4,
  NICHES,
  PROOF_IMAGES,
  BONUSES,
  TESTIMONIALS,
  CHECKOUT_URLS,
  trackInitiateCheckout,
  warmAllPageImages,
} from './data/pageData';
import {
  Carousel,
  InfiniteMarquee,
  TestimonialsCarousel,
  FaqSection,
  VideoTourPlayer,
  PricingSection,
  GallerySection,
  SpecialOfferModal,
} from './components/PageSections';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [heroVideoStarted, setHeroVideoStarted] = useState(false);
  const [heroPreload, setHeroPreload] = useState<'none' | 'metadata' | 'auto'>('none');
  const [pageAssetsWarm, setPageAssetsWarm] = useState(false);
  const heroVideoRef = React.useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Stage 1: warm video moov header immediately on mount
    setHeroPreload((prev) => (prev === 'none' ? 'metadata' : prev));

    // Stage 2: right after Hero paints, pre-buffer Hero video AND silently decode all page images so everything is loaded immediately
    let bufferTimer: ReturnType<typeof setTimeout> | null = null;
    const startFullWarm = () => {
      const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
      if (conn?.saveData) return;

      // Wait until the first paint is fully done (window load) and the browser is idle,
      // so the warm-up never competes with above-the-fold content.
      const run = () => {
        setPageAssetsWarm(true);
        warmAllPageImages();
        if (conn?.effectiveType !== '2g' && conn?.effectiveType !== 'slow-2g') {
          bufferTimer = globalThis.setTimeout(() => setHeroPreload('auto'), 2500);
        }
      };
      const schedule = () => {
        if ('requestIdleCallback' in window) {
          (window as Window & { requestIdleCallback: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback(run, { timeout: 3000 });
        } else {
          bufferTimer = globalThis.setTimeout(run, 1200);
        }
      };
      if (document.readyState === 'complete') schedule();
      else window.addEventListener('load', schedule, { once: true });
    };

    const rafId = window.requestAnimationFrame(() => startFullWarm());

    return () => {
      window.cancelAnimationFrame(rafId);
      if (bufferTimer) globalThis.clearTimeout(bufferTimer);
    };
  }, []);

  const warmHeroBufferNow = () => {
    setHeroPreload('auto');
  };

  const handleHeroVideoPlay = () => {
    setHeroVideoStarted(true);
    setHeroPreload('auto');
    const video = heroVideoRef.current;
    if (video) {
      if (!video.getAttribute('src')) {
        video.src = '/assets/hero_vsl.mp4';
      }
      video.muted = false;
      video.volume = 1;
      video.play().catch(() => {});
    }
  };

  const scrollToPremiumOffer = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('oferta-3990');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen text-white relative overflow-hidden bg-black">
      <div className="relative z-10">
        {/* TOP ANNOUNCEMENT BAR */}
        <a
          href="#oferta-3990"
          onClick={scrollToPremiumOffer}
          className="block w-full px-3 py-2.5 text-center text-[11px] sm:text-xs md:text-sm font-black uppercase tracking-wide text-white border-b border-white/20 shadow-[0_4px_20px_rgba(220,38,38,0.35)] transition-opacity hover:opacity-95"
          style={{
            backgroundImage: 'linear-gradient(90deg, #991b1b 0%, #dc2626 38%, #16a34a 62%, #14532d 100%)',
          }}
        >
          <span className="drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
            🔥🎆 NEW YEAR • 50% OFF: ENTIRE SITE FOR UNLIMITED TIME! 🎆🔥
          </span>
        </a>

        {/* HERO SECTION */}
        <section id="hero" className="px-4 pt-10 sm:pt-12 pb-16 text-center scroll-mt-16">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold tracking-wider"
            style={{
              backgroundColor: 'rgba(0, 255, 102, 0.12)',
              color: '#00ff66',
              border: '1.5px solid #00ff66',
              boxShadow: '0 0 15px rgba(0, 255, 102, 0.35)',
            }}
          >
            <span className="relative flex h-2 w-2">
              <span
                className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping"
                style={{ backgroundColor: '#00ff66' }}
              />
              <span
                className="relative inline-flex h-2 w-2 rounded-full"
                style={{ backgroundColor: '#00ff66' }}
              />
            </span>
            FOR 3D PRINTER OWNERS WHO WANT TO TURN FILES INTO PRODUCTS
          </div>

          <h1 className="mt-6 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black leading-tight max-w-3xl mx-auto uppercase tracking-tight">
            YOU DIDN'T BUY A 3D PRINTER TO LET IT SIT IDLE.{' '}
            <span
              style={{
                backgroundImage: 'linear-gradient(135deg, #00ff66, #6effa8)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              DISCOVER NEW PRODUCT IDEAS TO PRINT AND SELL.
            </span>
          </h1>

          {/* Hero Video (Zero-bandwidth poster facade until clicked) */}
          <div className="mt-10 mx-auto w-full max-w-[360px] relative">
            <div
              className="absolute -inset-12 pointer-events-none"
              style={{ background: 'radial-gradient(circle at 50% 50%, rgba(0, 255, 102, 0.36), transparent 68%)' }}
            />
            <div
              className="relative rounded-3xl overflow-hidden bg-neutral-950"
              style={{
                aspectRatio: '9 / 16',
                border: '2px solid #00ff66',
                boxShadow: '0 0 45px rgba(0, 255, 102, 0.5), 0 0 15px rgba(0, 255, 102, 0.3)',
              }}
            >
              <video
                ref={heroVideoRef}
                controlsList="nodownload noremoteplayback noplaybackrate"
                disablePictureInPicture
                disableRemotePlayback
                onContextMenu={(e) => e.preventDefault()}
                src={heroPreload !== 'none' || heroVideoStarted ? '/assets/hero_vsl.mp4' : undefined}
                title="Central Prime 3D presentation video"
                controls={heroVideoStarted}
                playsInline
                preload={heroVideoStarted ? 'auto' : heroPreload}
                onEnded={() => setHeroVideoStarted(false)}
                className={`absolute inset-0 h-full w-full object-cover ${heroVideoStarted ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
              >
                Your browser does not support video playback.
              </video>

              {!heroVideoStarted && (
                <button
                  type="button"
                  onClick={handleHeroVideoPlay}
                  onPointerEnter={warmHeroBufferNow}
                  onTouchStart={warmHeroBufferNow}
                  onFocus={warmHeroBufferNow}
                  aria-label="Play Central Prime 3D presentation video"
                  className="absolute inset-0 z-10 w-full h-full flex items-center justify-center cursor-pointer group focus:outline-none focus:ring-2 focus:ring-[#00ff66]"
                >
                  <img
                    src="/assets/hero_poster.webp"
                    alt="Central Prime 3D presentation video"
                    loading="eager"
                    decoding="sync"
                    fetchPriority="high"
                    width="360"
                    height="640"
                    className="absolute inset-0 h-full w-full object-cover block"
                  />
                  <div className="absolute inset-0 bg-black/15 group-hover:bg-black/5 transition-colors" />
                  <span className="relative z-10 inline-flex items-center justify-center transition-transform duration-200 group-hover:scale-110 active:scale-95 drop-shadow-[0_10px_28px_rgba(0,0,0,0.75)]">
                    <svg viewBox="0 0 68 48" className="w-[74px] h-[52px]" aria-hidden="true">
                      <path
                        d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55C3.97 2.33 2.27 4.81 1.48 7.74.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"
                        fill="#FF0000"
                      />
                      <path d="M45 24L27 14v20" fill="#FFFFFF" />
                    </svg>
                  </span>
                </button>
              )}
            </div>
          </div>

          <p className="mt-10 text-base md:text-lg max-w-2xl mx-auto text-white/75">
            Get access to an organized library of curated models across different categories to discover new ideas, test products and expand what your 3D printer can do.
          </p>

          <p
            className="mt-5 text-sm md:text-base font-black uppercase tracking-wide max-w-xl mx-auto"
            style={{ color: '#00ff66', textShadow: '0 0 10px rgba(0, 255, 102, 0.4)' }}
          >
            Less time hunting for STLs. More time testing products.
          </p>

          <ul className="mt-10 flex flex-wrap justify-center gap-3 max-w-3xl mx-auto text-sm">
            <li
              className="px-4 py-2 rounded-full"
              style={{
                border: '1.5px solid #00ff66',
                backgroundColor: 'rgba(0, 255, 102, 0.1)',
                boxShadow: '0 0 12px rgba(0, 255, 102, 0.25)',
              }}
            >
              ✓ Curated models
            </li>
            <li
              className="px-4 py-2 rounded-full"
              style={{
                border: '1.5px solid #00ff66',
                backgroundColor: 'rgba(0, 255, 102, 0.1)',
                boxShadow: '0 0 12px rgba(0, 255, 102, 0.25)',
              }}
            >
              ✓ Many categories to explore
            </li>
            <li
              className="px-4 py-2 rounded-full"
              style={{
                border: '1.5px solid #00ff66',
                backgroundColor: 'rgba(0, 255, 102, 0.1)',
                boxShadow: '0 0 12px rgba(0, 255, 102, 0.25)',
              }}
            >
              ✓ Organized library
            </li>
            <li
              className="px-4 py-2 rounded-full"
              style={{
                border: '1.5px solid #00ff66',
                backgroundColor: 'rgba(0, 255, 102, 0.1)',
                boxShadow: '0 0 12px rgba(0, 255, 102, 0.25)',
              }}
            >
              ✓ New product ideas
            </li>
            <li
              className="px-4 py-2 rounded-full"
              style={{
                border: '1.5px solid #00ff66',
                backgroundColor: 'rgba(0, 255, 102, 0.1)',
                boxShadow: '0 0 12px rgba(0, 255, 102, 0.25)',
              }}
            >
              ✓ Fast access to files
            </li>
          </ul>

          <a
            href="#oferta-3990"
            onClick={scrollToPremiumOffer}
            className="inline-block mt-8 px-8 py-4 rounded-full font-black text-lg uppercase tracking-wider text-black shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300"
            style={{
              backgroundImage: 'linear-gradient(135deg, #00ff66, #00e64d)',
              boxShadow: '0 0 35px rgba(0, 255, 102, 0.7), 0 10px 40px rgba(0, 255, 102, 0.4)',
              color: '#000000',
            }}
          >
            I WANT TO FIND WHAT TO PRINT ↓
          </a>

          <p className="mt-4 text-xs tracking-widest text-white/50 font-bold">
            DIGITAL ACCESS • INSTANT DELIVERY • ORGANIZED LIBRARY
          </p>
        </section>

        {/* SECTION: PRODUTOS / MODELOS SELECIONADOS */}
        <section id="produtos" className="px-4 py-20 max-w-7xl mx-auto scroll-mt-16 perf-section">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-center uppercase">
            START WITH{' '}
            <span
              style={{
                backgroundImage: 'linear-gradient(135deg, #00ff66, #6effa8)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              CURATED MODELS
            </span>{' '}
            BUILT FOR TESTING NEW PRODUCTS
          </h2>

          <p className="mt-4 text-center text-white/70 max-w-2xl mx-auto">
            Instead of downloading random files, explore a selection of models to create, test and grow your 3D printing catalog.
          </p>

          <div className="mt-10 space-y-4">
            {/* Linha 1: Modelos Originais (sentido normal para a esquerda) */}
            <InfiniteMarquee items={SELECTED_MODELS} direction="left" speedSeconds={34} />
            {/* Linha 2: Mascotes Esportivos & Colecionáveis (sentido para a direita) */}
            <InfiniteMarquee items={SELECTED_MODELS_ROW2} direction="right" speedSeconds={34} />
            {/* Linha 3: Canecas Gamer Colecionáveis (sentido para a esquerda para dinamismo) */}
            <InfiniteMarquee items={SELECTED_MODELS_ROW3} direction="left" speedSeconds={32} />
            {/* Linha 4: Novos Modelos Geek, Anime & Amigurumi (sentido para a direita) */}
            <InfiniteMarquee items={SELECTED_MODELS_ROW4} direction="right" speedSeconds={38} />
          </div>

          <p className="mt-6 text-center text-white/70 max-w-2xl mx-auto text-sm md:text-base">
            A great print starts before the slicer: it starts with choosing the right product to test.
          </p>

          <div className="text-center">
            <a
              href="#oferta-3990"
              onClick={scrollToPremiumOffer}
              className="inline-block mt-10 px-7 py-3 rounded-full font-black text-sm uppercase tracking-wider text-black hover:scale-105 active:scale-95 transition-all duration-300"
              style={{
                backgroundImage: 'linear-gradient(135deg, #00ff66, #00e64d)',
                boxShadow: '0 0 25px rgba(0, 255, 102, 0.7), 0 8px 30px rgba(0, 255, 102, 0.4)',
                color: '#000000',
              }}
            >
              See curated models ↓
            </a>
          </div>
        </section>

        {/* SECTION: O PROBLEMA */}
        <section id="problema" className="px-4 py-20 max-w-4xl mx-auto text-center scroll-mt-16 perf-static-section">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase max-w-3xl mx-auto">
            THE PROBLEM ISN'T HAVING TOO FEW FILES. IT'S{' '}
            <span
              style={{
                backgroundImage: 'linear-gradient(135deg, #00ff66, #6effa8)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              NOT KNOWING WHICH ONES ARE WORTH TESTING.
            </span>
          </h2>

          <p className="mt-6 text-white/70 max-w-2xl mx-auto">
            Anyone who works with 3D printing knows this scenario:
          </p>

          <ul className="mt-8 space-y-3 text-left max-w-xl mx-auto">
            <li className="flex items-center gap-3 text-white/80">
              <span style={{ color: '#00ff66', textShadow: '0 0 8px #00ff66' }} className="text-xl font-bold">✕</span>
              <span className="font-bold text-sm">HUNDREDS OF STLS SAVED ON YOUR COMPUTER</span>
            </li>
            <li className="flex items-center gap-3 text-white/80">
              <span style={{ color: '#00ff66', textShadow: '0 0 8px #00ff66' }} className="text-xl font-bold">✕</span>
              <span className="font-bold text-sm">HOURS SPENT SEARCHING FOR FILES</span>
            </li>
            <li className="flex items-center gap-3 text-white/80">
              <span style={{ color: '#00ff66', textShadow: '0 0 8px #00ff66' }} className="text-xl font-bold">✕</span>
              <span className="font-bold text-sm">MODELS THAT NEVER LEAVE THE FOLDER</span>
            </li>
            <li className="flex items-center gap-3 text-white/80">
              <span style={{ color: '#00ff66', textShadow: '0 0 8px #00ff66' }} className="text-xl font-bold">✕</span>
              <span className="font-bold text-sm">FILAMENT WASTED ON PRODUCTS PICKED WITHOUT DIRECTION</span>
            </li>
            <li className="flex items-center gap-3 text-white/80">
              <span style={{ color: '#00ff66', textShadow: '0 0 8px #00ff66' }} className="text-xl font-bold">✕</span>
              <span className="font-bold text-sm">HARD TIME DECIDING THE NEXT ITEM FOR YOUR CATALOG</span>
            </li>
          </ul>

          <p className="mt-10 text-white/70 max-w-2xl mx-auto">
            Having thousands of files doesn't mean having thousands of products.
          </p>
          <p className="mt-4 text-white/70 max-w-2xl mx-auto">
            What really matters is finding good ideas, choosing a category and putting the product on the market to test it.
          </p>

          <p
            className="mt-10 mx-auto max-w-2xl p-6 rounded-2xl text-lg md:text-xl font-black uppercase"
            style={{
              border: '1.5px solid #00ff66',
              backgroundColor: 'rgba(0, 255, 102, 0.1)',
              boxShadow: '0 0 25px rgba(0, 255, 102, 0.3)',
            }}
          >
            More files don't solve the problem.{' '}
            <span
              style={{
                backgroundImage: 'linear-gradient(135deg, #00ff66, #6effa8)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              Better product ideas do.
            </span>
          </p>

          <a
            href="#oferta-3990"
            onClick={scrollToPremiumOffer}
            className="inline-block mt-10 px-7 py-3 rounded-full font-black text-sm uppercase tracking-wider text-black hover:scale-105 active:scale-95 transition-all duration-300"
            style={{
              backgroundImage: 'linear-gradient(135deg, #00ff66, #00e64d)',
              boxShadow: '0 0 25px rgba(0, 255, 102, 0.7), 0 8px 30px rgba(0, 255, 102, 0.4)',
              color: '#000000',
            }}
          >
            I want to find new ideas ↓
          </a>
        </section>

        {/* SECTION: CATEGORIAS / NICHOS */}
        <section id="categorias" className="px-4 py-20 max-w-7xl mx-auto scroll-mt-16 perf-section">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-center uppercase">
            EXPLORE DIFFERENT NICHES{' '}
            <span
              style={{
                backgroundImage: 'linear-gradient(135deg, #00ff66, #6effa8)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              WITHOUT STARTING YOUR RESEARCH FROM SCRATCH
            </span>
          </h2>

          <p className="mt-4 text-center text-white/70 max-w-2xl mx-auto">
            Browse a wide range of categories and quickly discover new types of products to add to your testing queue.
          </p>

          <div className="mt-10">
            <Carousel items={NICHES} />
          </div>

          <div className="text-center">
            <a
              href="#oferta-3990"
              onClick={scrollToPremiumOffer}
              className="inline-block mt-10 px-7 py-3 rounded-full font-black text-sm uppercase tracking-wider text-black hover:scale-105 active:scale-95 transition-all duration-300"
              style={{
                backgroundImage: 'linear-gradient(135deg, #00ff66, #00e64d)',
                boxShadow: '0 0 25px rgba(0, 255, 102, 0.7), 0 8px 30px rgba(0, 255, 102, 0.4)',
                color: '#000000',
              }}
            >
              I want to explore the categories ↓
            </a>
          </div>
        </section>

        {/* SECTION: PROVAS / MARKET REFERENCIA */}
        <section id="provas" className="px-4 py-20 max-w-6xl mx-auto text-center scroll-mt-16 perf-section">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase max-w-3xl mx-auto">
            BEFORE YOU PRINT, SEE WHAT{' '}
            <span
              style={{
                backgroundImage: 'linear-gradient(135deg, #00ff66, #6effa8)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              IS ALREADY BEING OFFERED ON THE MARKET
            </span>
          </h2>

          <p className="mt-4 text-white/70 max-w-2xl mx-auto">
            Use marketplace references to observe categories, products and listings that already exist on the market and find new ideas for your own tests.
          </p>
          <p className="mt-4 text-white/60 max-w-2xl mx-auto text-sm">
            You don't have to start every search from a blank screen.
          </p>

          <div className="mt-10 flex flex-col gap-4 max-w-2xl mx-auto">
            {PROOF_IMAGES.map((imgSrc, idx) => (
              <img
                key={idx}
                src={imgSrc}
                alt={`Sales proof ${idx + 1}`}
                loading={pageAssetsWarm ? 'eager' : 'lazy'}
                decoding="async"
                width="880"
                height="438"
                referrerPolicy="no-referrer"
                className="w-full rounded-xl shadow-xl transition-transform hover:scale-[1.01]"
                style={{
                  border: '1.5px solid #00ff66',
                  boxShadow: '0 0 20px rgba(0, 255, 102, 0.25)',
                }}
              />
            ))}
          </div>

          <p
            className="mt-8 text-lg font-black uppercase tracking-wide"
            style={{ color: '#00ff66', textShadow: '0 0 10px rgba(0, 255, 102, 0.4)' }}
          >
            Observe. Choose. Produce. Test.
          </p>
          <p className="mt-6 text-xs text-white/50">
            * RESULTS DEPEND ON EXECUTION, MARKETING, PRICING AND MARKET DEMAND.
          </p>

          <a
            href="#oferta-3990"
            onClick={scrollToPremiumOffer}
            className="inline-block mt-10 px-7 py-3 rounded-full font-black text-sm uppercase tracking-wider text-black hover:scale-105 active:scale-95 transition-all duration-300"
            style={{
              backgroundImage: 'linear-gradient(135deg, #00ff66, #00e64d)',
              boxShadow: '0 0 25px rgba(0, 255, 102, 0.7), 0 8px 30px rgba(0, 255, 102, 0.4)',
              color: '#000000',
            }}
          >
            I want to access the references ↓
          </a>
        </section>

        {/* SECTION: BONUS */}
        <section id="bonus" className="px-4 py-20 max-w-6xl mx-auto scroll-mt-16 perf-section">
          {/* Badge highlighting inclusion in Premium */}
          <div className="flex justify-center mb-4">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black tracking-wider uppercase"
              style={{
                backgroundColor: 'rgba(0, 255, 102, 0.15)',
                color: '#6effa8',
                border: '1.5px solid #00ff66',
                boxShadow: '0 0 15px rgba(0, 255, 102, 0.35)',
              }}
            >
              <span className="w-2 h-2 rounded-full bg-[#6effa8] animate-pulse" />
              BONUSES INCLUDED WITH PREMIUM ACCESS
            </div>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-center uppercase max-w-4xl mx-auto">
            A SINGLE IDEA CAN BECOME YOUR NEXT PRODUCT.{' '}
            <span
              style={{
                backgroundImage: 'linear-gradient(135deg, #00ff66, #6effa8)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              ALL THESE BONUSES ARE UNLOCKED WITH PREMIUM ACCESS.
            </span>
          </h2>

          <p className="mt-4 text-center text-white/80 max-w-3xl mx-auto text-sm sm:text-base leading-relaxed">
            When you get your <strong className="text-white font-bold underline decoration-[#00ff66]">Premium Access</strong>, you don't just get the curated models — you also get <strong className="text-[#6effa8] font-bold">all {BONUSES.length} exclusive bonuses below</strong> as a gift, 100% unlocked immediately in your members area so you can start profiting across different niches.
          </p>

          <div className="mt-12 grid md:grid-cols-2 gap-6">
            {BONUSES.map((bonus) => (
              <div
                key={bonus.id}
                className="rounded-2xl overflow-hidden p-4 flex gap-4 items-center transition-all duration-300 hover:scale-[1.02]"
                style={{
                  border: '1.5px solid #00ff66',
                  boxShadow: '0 0 15px rgba(0, 255, 102, 0.2)',
                  backgroundColor: '#1a1c1f',
                }}
              >
                <img
                  src={bonus.img}
                  alt={bonus.title}
                  loading={pageAssetsWarm ? 'eager' : 'lazy'}
                  decoding="async"
                  width="112"
                  height="112"
                  referrerPolicy="no-referrer"
                  className={`w-28 h-28 ${bonus.imgClass || 'object-cover object-center'} rounded-xl flex-shrink-0 bg-neutral-900 border border-[#00ff6655]`}
                />
                <div>
                  <div className="text-xs font-bold" style={{ color: '#00ff66', textShadow: '0 0 6px rgba(0, 255, 102, 0.5)' }}>
                    BONUS {bonus.id}
                  </div>
                  <h3 className="mt-1 font-black uppercase text-sm">{bonus.title}</h3>
                  <p className="mt-2 text-xs text-white/70">{bonus.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href="#oferta-3990"
              onClick={scrollToPremiumOffer}
              className="inline-block mt-10 px-7 py-3 rounded-full font-black text-sm uppercase tracking-wider text-black hover:scale-105 active:scale-95 transition-all duration-300"
              style={{
                backgroundImage: 'linear-gradient(135deg, #00ff66, #00e64d)',
                boxShadow: '0 0 25px rgba(0, 255, 102, 0.7), 0 8px 30px rgba(0, 255, 102, 0.4)',
                color: '#000000',
              }}
            >
              I want Premium Access with All Bonuses ↓
            </a>
          </div>
        </section>

        {/* SECTION: AREA DE MEMBROS VIP */}
        <section id="area" className="px-4 py-20 max-w-6xl mx-auto text-center scroll-mt-16 perf-section">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold tracking-wider"
            style={{
              backgroundColor: 'rgba(0, 255, 102, 0.12)',
              color: '#00ff66',
              border: '1.5px solid #00ff66',
              boxShadow: '0 0 15px rgba(0, 255, 102, 0.35)',
            }}
          >
            <span className="relative flex h-2 w-2">
              <span
                className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping"
                style={{ backgroundColor: '#00ff66' }}
              />
              <span
                className="relative inline-flex h-2 w-2 rounded-full"
                style={{ backgroundColor: '#00ff66' }}
              />
            </span>
            💻 INSIDE THE VIP MEMBERS AREA
          </div>

          <h2 className="mt-6 text-2xl sm:text-3xl md:text-4xl font-black uppercase max-w-3xl mx-auto">
            LOG IN, PICK A CATEGORY AND{' '}
            <span
              style={{
                backgroundImage: 'linear-gradient(135deg, #00ff66, #6effa8)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              FIND YOUR NEXT IDEA IN MINUTES
            </span>
          </h2>

          <p className="mt-4 text-white/70 max-w-2xl mx-auto">
            No more scattered files and messy folders. Central Prime is organized to make your search easier and speed up your testing.
          </p>

          {/* Vídeo Tour da Área de Membros VIP */}
          <VideoTourPlayer
            src="/assets/area_tour.mp4"
            poster="/assets/area_membros_new_poster.webp"
            title="VIP Members Area — Central Prime 3D"
          />

          <div className="mt-10 max-w-5xl mx-auto grid md:grid-cols-3 gap-6 text-left">
            <div
              className="p-6 rounded-2xl transition-all duration-300 hover:scale-[1.02]"
              style={{
                border: '1.5px solid #00ff66',
                boxShadow: '0 0 15px rgba(0, 255, 102, 0.2)',
                backgroundColor: '#1a1c1f',
              }}
            >
              <h4 className="font-black text-sm text-white">📁 ORGANIZED BY CATEGORY</h4>
              <p className="mt-2 text-sm text-white/70">
                Quickly find the type of product you want to explore.
              </p>
            </div>
            <div
              className="p-6 rounded-2xl transition-all duration-300 hover:scale-[1.02]"
              style={{
                border: '1.5px solid #00ff66',
                boxShadow: '0 0 15px rgba(0, 255, 102, 0.2)',
                backgroundColor: '#1a1c1f',
              }}
            >
              <h4 className="font-black text-sm text-white">⚡ ACCESS TO THE FILES</h4>
              <p className="mt-2 text-sm text-white/70">
                Locate models without relying on endless searches across different sites.
              </p>
            </div>
            <div
              className="p-6 rounded-2xl transition-all duration-300 hover:scale-[1.02]"
              style={{
                border: '1.5px solid #00ff66',
                boxShadow: '0 0 15px rgba(0, 255, 102, 0.2)',
                backgroundColor: '#1a1c1f',
              }}
            >
              <h4 className="font-black text-sm text-white">🛡 CURATED MODELS</h4>
              <p className="mt-2 text-sm text-white/70">
                Get new options to explore without starting every search from scratch.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <a
              href="#oferta-3990"
              onClick={scrollToPremiumOffer}
              className="inline-block mt-10 px-7 py-3 rounded-full font-black text-sm uppercase tracking-wider text-black hover:scale-105 active:scale-95 transition-all duration-300"
              style={{
                backgroundImage: 'linear-gradient(135deg, #00ff66, #00e64d)',
                boxShadow: '0 0 25px rgba(0, 255, 102, 0.7), 0 8px 30px rgba(0, 255, 102, 0.4)',
                color: '#000000',
              }}
            >
              I want to see Central Prime ↓
            </a>
          </div>
        </section>

        {/* SECTION: DEPOIMENTOS */}
        <section id="depoimentos" className="px-4 py-20 max-w-6xl mx-auto text-center scroll-mt-16 perf-section">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase max-w-3xl mx-auto">
            SEE WHAT HAPPENS WHEN YOU{' '}
            <span
              style={{
                backgroundImage: 'linear-gradient(135deg, #00ff66, #6effa8)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              STOP SEARCHING AND START TESTING
            </span>
          </h2>

          <p className="mt-4 text-white/70 max-w-2xl mx-auto">
            Check out some messages from people who joined Central Prime and started exploring new models and product possibilities.
          </p>

          <div className="mt-10">
            <TestimonialsCarousel images={TESTIMONIALS} />
          </div>

          <a
            href="#oferta-3990"
            onClick={scrollToPremiumOffer}
            className="inline-block mt-10 px-7 py-3 rounded-full font-black text-sm uppercase tracking-wider text-black hover:scale-105 active:scale-95 transition-all duration-300"
            style={{
              backgroundImage: 'linear-gradient(135deg, #00ff66, #00e64d)',
              boxShadow: '0 0 25px rgba(0, 255, 102, 0.7), 0 8px 30px rgba(0, 255, 102, 0.4)',
              color: '#000000',
            }}
          >
            Continue ↓
          </a>
        </section>

        {/* SECTION: OBJECÃO */}
        <section id="objecao" className="px-4 py-20 max-w-3xl mx-auto text-center scroll-mt-16 perf-static-section">
          <h2 className="text-3xl md:text-5xl font-black uppercase">
            “BUT I DON'T KNOW{' '}
            <span
              style={{
                backgroundImage: 'linear-gradient(135deg, #00ff66, #6effa8)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              WHICH PRODUCT TO CHOOSE…
            </span>”
          </h2>

          <p className="mt-6 text-white/70">
            And that's exactly one of the reasons to have an organized library.
          </p>
          <p className="mt-4 text-white/70">
            You don't need to nail “the perfect product” on the first try. You can:
          </p>

          <ul className="mt-8 space-y-3 text-left max-w-xl mx-auto">
            <li className="flex items-start gap-3 text-white/80">
              <span style={{ color: '#00ff66', textShadow: '0 0 8px #00ff66' }} className="font-black">✓</span>
              <span className="text-sm font-bold">explore different categories</span>
            </li>
            <li className="flex items-start gap-3 text-white/80">
              <span style={{ color: '#00ff66', textShadow: '0 0 8px #00ff66' }} className="font-black">✓</span>
              <span className="text-sm font-bold">choose models that make sense for your setup</span>
            </li>
            <li className="flex items-start gap-3 text-white/80">
              <span style={{ color: '#00ff66', textShadow: '0 0 8px #00ff66' }} className="font-black">✓</span>
              <span className="text-sm font-bold">produce small batches</span>
            </li>
            <li className="flex items-start gap-3 text-white/80">
              <span style={{ color: '#00ff66', textShadow: '0 0 8px #00ff66' }} className="font-black">✓</span>
              <span className="text-sm font-bold">test new ideas</span>
            </li>
            <li className="flex items-start gap-3 text-white/80">
              <span style={{ color: '#00ff66', textShadow: '0 0 8px #00ff66' }} className="font-black">✓</span>
              <span className="text-sm font-bold">watch how the market responds</span>
            </li>
            <li className="flex items-start gap-3 text-white/80">
              <span style={{ color: '#00ff66', textShadow: '0 0 8px #00ff66' }} className="font-black">✓</span>
              <span className="text-sm font-bold">repeat whatever makes sense for your operation</span>
            </li>
          </ul>

          <p
            className="mt-10 mx-auto max-w-2xl p-6 rounded-2xl text-lg md:text-xl font-black uppercase"
            style={{
              border: '1.5px solid #00ff66',
              backgroundColor: 'rgba(0, 255, 102, 0.1)',
              boxShadow: '0 0 25px rgba(0, 255, 102, 0.3)',
            }}
          >
            The goal isn't to guess.{' '}
            <span
              style={{
                backgroundImage: 'linear-gradient(135deg, #00ff66, #6effa8)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              It's to have options to test.
            </span>
          </p>

          <a
            href="#oferta-3990"
            onClick={scrollToPremiumOffer}
            className="inline-block mt-10 px-7 py-3 rounded-full font-black text-sm uppercase tracking-wider text-black hover:scale-105 active:scale-95 transition-all duration-300"
            style={{
              backgroundImage: 'linear-gradient(135deg, #00ff66, #00e64d)',
              boxShadow: '0 0 25px rgba(0, 255, 102, 0.7), 0 8px 30px rgba(0, 255, 102, 0.4)',
              color: '#000000',
            }}
          >
            Continue ↓
          </a>
        </section>

        {/* SECTION: MODELOS E IMPRESSÕES NA PRÁTICA (3 CARROSSÉIS INFINITOS) */}
        <GallerySection onCtaClick={scrollToPremiumOffer} />

        {/* SECTION: OFERTA (3 PLANOS) */}
        <PricingSection onOpenBasicModal={() => setIsModalOpen(true)} />

        {/* SECTION: GARANTIA DE 14 DIAS */}
        <section id="garantia" className="px-4 py-16 sm:py-20 max-w-4xl mx-auto scroll-mt-16 perf-static-section">
          <div
            className="p-6 sm:p-10 md:p-12 rounded-3xl relative overflow-hidden"
            style={{
              border: '1.5px solid #00ff66',
              boxShadow: '0 0 35px rgba(0, 255, 102, 0.25)',
              backgroundColor: '#1a1c1f',
            }}
          >
            <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-10">
              {/* Imagem do Selo de 14 Dias */}
              <div className="flex-shrink-0 relative flex items-center justify-center">
                <div
                  className="absolute -inset-6 rounded-full pointer-events-none"
                  style={{ background: 'radial-gradient(circle at 50% 50%, rgba(0, 255, 102, 0.32), transparent 68%)' }}
                />
                <img
                  src="/assets/garantia-14-dias.webp"
                  alt="14-Day Unconditional Guarantee"
                  loading={pageAssetsWarm ? 'eager' : 'lazy'}
                  decoding="async"
                  width="280"
                  height="280"
                  referrerPolicy="no-referrer"
                  className="relative w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 object-contain drop-shadow-[0_0_25px_rgba(0,255,102,0.4)]"
                />
              </div>

              {/* Textos da Garantia */}
              <div className="text-center md:text-left flex-1">
                <div
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-black tracking-wider uppercase mb-4"
                  style={{
                    backgroundColor: 'rgba(0, 255, 102, 0.15)',
                    color: '#6effa8',
                    border: '1px solid #00ff6680',
                  }}
                >
                  🛡️ ZERO RISK FOR YOU
                </div>

                <h2 className="text-2xl sm:text-3xl font-black uppercase text-white leading-tight">
                  UNCONDITIONAL{' '}
                  <span
                    style={{
                      backgroundImage: 'linear-gradient(135deg, #00ff66, #6effa8)',
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      color: 'transparent',
                    }}
                  >
                    14-DAY GUARANTEE
                  </span>
                </h2>

                <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed">
                  You have <strong>14 full days</strong> to access Central Prime 3D™, explore every category, download the STL files and test the models on your printer.
                </p>

                <p className="mt-3 text-sm sm:text-base text-white/70 leading-relaxed">
                  If for any reason you feel the content isn't for you, just request a refund on the platform and we'll return <strong>100% of your investment</strong>, no hassle and no red tape.
                </p>

                <div className="mt-6 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6 text-xs text-white/70 font-bold uppercase tracking-wide">
                  <span className="flex items-center gap-1.5 text-[#00ff66]">
                    ✓ Risk-free trial
                  </span>
                  <span className="flex items-center gap-1.5 text-[#00ff66]">
                    ✓ Simple refunds
                  </span>
                  <span className="flex items-center gap-1.5 text-[#00ff66]">
                    ✓ Dedicated support
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION: DUVIDAS FREQUENTES */}
        <FaqSection />

        {/* SECTION: FINAL CALL TO ACTION */}
        <section className="px-4 py-20 text-center max-w-3xl mx-auto perf-static-section">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase">
            STOP LETTING YOUR{' '}
            <span
              style={{
                backgroundImage: 'linear-gradient(135deg, #00ff66, #6effa8)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              PRINTER SIT IDLE
            </span>
          </h2>

          <p className="mt-6 text-white/70">
            Get access to the curated Central Prime 3D™ library, organize your products and start testing sales on Etsy, Amazon and other marketplaces.
          </p>

          <a
            href={CHECKOUT_URLS.premium}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackInitiateCheckout('Lifetime Complete Plan New Year - Final CTA $19.90', 19.90)}
            className="inline-block mt-8 px-8 py-4 rounded-full font-black text-lg uppercase tracking-wider text-black shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300"
            style={{
              backgroundImage: 'linear-gradient(135deg, #00ff66, #00e64d)',
              boxShadow: '0 0 45px rgba(0, 255, 102, 0.75), 0 15px 40px rgba(0, 255, 102, 0.4)',
              color: '#000000',
            }}
          >
            I WANT ACCESS TO CENTRAL NOW
          </a>

          <p
            className="mt-6 text-xs tracking-widest font-bold"
            style={{ color: '#00ff66', textShadow: '0 0 10px rgba(0, 255, 102, 0.4)' }}
          >
            14-DAY UNCONDITIONAL GUARANTEE
          </p>
        </section>

        {/* FOOTER */}
        <footer
          className="px-4 py-10 text-center text-xs text-white/40 border-t"
          style={{ borderColor: '#ffffff10' }}
        >
          © Central Prime 3D™ — All rights reserved.
        </footer>
      </div>

      {/* SPECIAL OFFER MODAL */}
      {isModalOpen && (
        <SpecialOfferModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
}
