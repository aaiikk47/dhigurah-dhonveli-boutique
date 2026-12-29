import { useEffect, useMemo, useState } from 'react';
import { Check, ChevronDown, Menu, X } from 'lucide-react';
import FadeContent from './components/FadeContent/FadeContent';
import { Icons8Icon } from './components/Icons8Icon';
import { CAFE_HIGHLIGHTS, EXCURSIONS, FAQS, PROPERTY, ROOMS } from './data/dhonveli';

type Season = 'low' | 'peak';
type TransferMode = 'speedboat' | 'flight';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState<string>(ROOMS[0].id);
  const [season, setSeason] = useState<Season>('peak');
  const [nights, setNights] = useState<number>(4);
  const [roomsCount, setRoomsCount] = useState<number>(1);
  const [transfer, setTransfer] = useState<TransferMode>('speedboat');
  const [selectedExcursions, setSelectedExcursions] = useState<string[]>(['whale-shark']);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    document.documentElement.classList.add('reveal-armed');
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

    const revealInView = () => {
      const vh = window.innerHeight || 900;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
      nodes.forEach((node) => {
        if (node.getBoundingClientRect().top < vh * 0.96) {
          node.setAttribute('data-visible', 'true');
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-visible', 'true');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    nodes.forEach((node) => observer.observe(node));
    revealInView();
    window.addEventListener('scroll', revealInView, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', revealInView);
    };
  }, []);

  const activeRoom = useMemo(
    () => ROOMS.find((r) => r.id === selectedRoomId) ?? ROOMS[0],
    [selectedRoomId]
  );

  const toggleExcursion = (id: string) => {
    setSelectedExcursions((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const nightly = season === 'peak' ? activeRoom.peakRate : activeRoom.lowRate;
    const roomSubtotal = nightly * nights * roomsCount;
    const guestsEst = roomsCount * 2;
    const excursionTotal = EXCURSIONS.filter((e) => selectedExcursions.includes(e.id)).reduce(
      (sum, e) => sum + e.price * guestsEst,
      0
    );
    const otaSavings = Math.round(roomSubtotal * 0.15);
    return {
      nightly,
      roomSubtotal,
      excursionTotal,
      grandTotal: roomSubtotal + excursionTotal,
      otaSavings,
    };
  }, [activeRoom, season, nights, roomsCount, selectedExcursions]);

  const bookingText = useMemo(() => {
    const chosenTours = EXCURSIONS.filter((e) => selectedExcursions.includes(e.id))
      .map((e) => e.name)
      .join(', ');
    const transferLabel =
      transfer === 'speedboat'
        ? 'Direct scheduled speedboat from Malé'
        : 'Domestic flight (MLE to VAM) + speedboat';
    return `Hello Mueed & Dhigurah Dhonveli Boutique! Direct stay inquiry: ${roomsCount}x ${
      activeRoom.name
    } for ${nights} nights (${season === 'peak' ? 'Peak Season Nov-Apr' : 'Green Season May-Oct'}). Transfer: ${transferLabel}.${
      chosenTours ? ` Excursions: ${chosenTours}.` : ''
    } Estimated direct total: $${estimate.grandTotal} USD. Preferred check-in date: `;
  }, [activeRoom, nights, roomsCount, season, transfer, selectedExcursions, estimate.grandTotal]);

  const whatsappHref = `https://wa.me/${PROPERTY.whatsappDigits}?text=${encodeURIComponent(
    bookingText
  )}`;
  const mailtoHref = `mailto:${PROPERTY.email}?subject=${encodeURIComponent(
    `Direct Stay Request: ${activeRoom.name} (${nights} nights)`
  )}&body=${encodeURIComponent(bookingText)}`;

  return (
    <div className="min-h-[100svh] bg-[var(--bg)] text-[var(--ink)]">
      <div
        aria-hidden="true"
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* FULL-BLEED TWILIGHT SANCTUARY HERO (100svh Desktop & Mobile) */}
      <section
        id="top"
        aria-label="Dhigurah Dhonveli Boutique hero"
        className="relative min-h-[100svh] w-full overflow-hidden bg-[var(--dark)] text-[var(--dark-ink)]"
      >
        <img
          src="/images/guesthouse-entrance-dusk-16966a.jpg"
          alt="Dhigurah Dhonveli Boutique illuminated white courtyard walls, wooden signboard, and coconut palm at dusk"
          width={1600}
          height={1068}
          className="print-drift absolute inset-0 h-full w-full object-cover object-center"
        />
        <div aria-hidden="true" className="dhonveli-hero-scrim pointer-events-none absolute inset-0" />

        {/* Overlay editorial navigation */}
        <header className="page-frame relative z-30">
          <div className="flex h-20 items-center justify-between gap-4">
            <a href="#top" className="display-face whitespace-nowrap text-xl text-white md:text-2xl">
              {PROPERTY.shortName}
            </a>

            <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
              <a href="#rooms" className="text-base text-white/90 hover:text-white">
                Rooms
              </a>
              <a href="#stay" className="text-base text-white/90 hover:text-white">
                Direct Stay
              </a>
              <a href="#cafe" className="text-base text-white/90 hover:text-white">
                #dhonvelicafe
              </a>
              <a href="#ocean" className="text-base text-white/90 hover:text-white">
                Whale Sharks
              </a>
              <a href="#faq" className="text-base text-white/90 hover:text-white">
                Arrival
              </a>
            </nav>

            <div className="flex items-center gap-2.5">
              <div className="hidden md:block">
                <a
                  href="#stay"
                  className="btn-primary min-h-[44px] whitespace-nowrap px-5 text-base"
                >
                  <Icons8Icon name="calendar" color="ffffff" size={16} />
                  Book Direct
                </a>
              </div>

              <button
                type="button"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center bg-[var(--dark-surface)] text-white md:hidden"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((o) => !o)}
              >
                {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {menuOpen && (
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-4 bg-[var(--dark)] p-6 text-white md:hidden"
            >
              {[
                ['Rooms', '#rooms'],
                ['Direct Stay', '#stay'],
                ['#dhonvelicafe', '#cafe'],
                ['Whale Sharks', '#ocean'],
                ['Arrival & FAQ', '#faq'],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className="py-1 text-lg text-white"
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              ))}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn-primary mt-2 w-full"
                onClick={() => setMenuOpen(false)}
              >
                <Icons8Icon name="whatsapp" color="ffffff" size={18} />
                WhatsApp {PROPERTY.phoneDisplay}
              </a>
            </nav>
          )}
        </header>

        {/* Bottom Editorial Composition — Monumental Title + Inset Gallery Plate */}
        <div className="page-frame relative z-20 flex min-h-[calc(100svh-5rem)] flex-col justify-end pt-16 pb-8 md:pb-12">
          <FadeContent trigger="mount" duration={0.7}>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h1
                  className="display-face m-0 text-white"
                  style={{ fontSize: 'clamp(2.8rem, 6vw, 5.5rem)', lineHeight: 0.98 }}
                >
                  Dhonveli Boutique
                </h1>
                <p
                  className="mt-5 max-w-[40ch] text-[#eef2ef]"
                  style={{ fontSize: 'var(--step-lead)', lineHeight: 1.38 }}
                >
                  Dhigurah Island, South Ari Atoll. Five quiet garden rooms fifty meters from
                  Bikini Beach with open-air showers, Maldivian breakfasts, and year-round whale
                  shark safaris.
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                  <a href="#stay" className="btn-primary w-full sm:w-auto">
                    <Icons8Icon name="bed" color="ffffff" size={18} />
                    Estimate Direct Stay
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 bg-[var(--paper)] px-6 text-base font-medium text-[var(--ink)] sm:w-auto"
                  >
                    <Icons8Icon name="whatsapp" color="1f5c49" size={18} />
                    WhatsApp Mueed
                  </a>
                </div>
              </div>

              {/* Right Inset Editorial Signboard Plate + Direct Proofs */}
              <div className="lg:col-span-5">
                <div className="bg-[var(--dark)]/85 p-5 text-[var(--dark-ink)]">
                  <div className="hidden items-center gap-4 pb-5 sm:flex">
                    <div className="w-28 shrink-0 overflow-hidden bg-[var(--dark-surface)]">
                      <img
                        src="/images/deluxe-double-room-interior-b3ac56.jpg"
                        alt="Deluxe King bedroom with natural timber headboard and crisp linens at Dhigurah Dhonveli Boutique"
                        width={1200}
                        height={1600}
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>
                    <p className="m-0 text-sm leading-relaxed text-[var(--dark-muted)]">
                      Roashanee Goalhi, Dhigurah Island. Personal pier pickup, five private-patio
                      rooms, and ocean safaris led by local hosts Mueed, Muaz, and Rauna.
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <span className="block text-sm text-[var(--dark-muted)]">Agoda</span>
                      <span className="tabular-nums mt-1 block text-lg font-medium text-white sm:text-xl">
                        9.1 / 10
                      </span>
                    </div>
                    <div>
                      <span className="block text-sm text-[var(--dark-muted)]">Booking.com</span>
                      <span className="tabular-nums mt-1 block text-lg font-medium text-white sm:text-xl">
                        8.9 / 10
                      </span>
                    </div>
                    <div>
                      <span className="block text-sm text-[var(--dark-muted)]">Bikini Beach</span>
                      <span className="tabular-nums mt-1 block text-lg font-medium text-white sm:text-xl">
                        50 m walk
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeContent>
        </div>
      </section>

      <main>

        {/* SECTION 1 — Intro: Heading captions a panorama */}
        <section className="page-frame bg-[var(--paper)] py-24 md:py-32" aria-labelledby="sanctuary-heading">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7" data-reveal>
              <img
                src="/images/courtyard-tropical-exterior-865473.jpg"
                alt="Peaceful tropical garden courtyard at Dhigurah Dhonveli Boutique"
                width={1600}
                height={1200}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="lg:col-span-5" data-reveal style={{ ['--delay' as string]: '90ms' }}>
              <h2
                id="sanctuary-heading"
                className="display-face m-0 text-[var(--ink)]"
                style={{ fontSize: 'var(--step-head)' }}
              >
                Five quiet rooms by the sea
              </h2>
              <p className="mt-6 max-w-[42ch] text-base leading-relaxed text-[var(--muted)]">
                With only five guest rooms around a palm-shaded courtyard, Dhigurah Dhonveli
                Boutique stays calm even in peak South Ari season. Wake up to freshly grated
                coconut and tuna mas huni served by Rauna, walk two minutes to powdery white sand,
                and step onto our morning boat with Muaz in search of whale sharks.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 2 — Rooms: Uneven prints (Frame run, one lifted) */}
        <section id="rooms" className="page-frame scroll-mt-24 py-24 md:py-36" aria-labelledby="rooms-heading">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2
              id="rooms-heading"
              className="display-face m-0 text-[var(--ink)]"
              style={{ fontSize: 'var(--step-head)' }}
              data-reveal
            >
              The rooms
            </h2>
            <p className="m-0 max-w-[44ch] text-base text-[var(--muted)]">
              Air conditioning, strong ceiling fans, private garden sitting patios, minibar,
              kettle, fast Wi-Fi, and open-air starry-sky showers in select rooms.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Print 1 — Tall primary room portrait */}
            <figure className="m-0 lg:col-span-5" data-reveal>
              <img
                src="/images/deluxe-double-room-interior-b3ac56.jpg"
                alt="Deluxe King bedroom with natural wood headboard, crisp white linens, and woven pendant lamp"
                width={1200}
                height={1600}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover"
              />
              <figcaption className="mt-5">
                <span className="display-face block text-2xl text-[var(--ink)]">
                  Deluxe King Garden Room
                </span>
                <span className="mt-1 block text-sm text-[var(--accent)]">
                  17 m² · Extra-large double bed · From $77/night direct
                </span>
                <span className="mt-2 block max-w-[42ch] text-base text-[var(--muted)]">
                  Timber accents, crisp linens, private outdoor terrace, and spacious en-suite with
                  open-air shower option.
                </span>
              </figcaption>
            </figure>

            {/* Print 2 — Lifted mid column twin room + patio */}
            <div className="flex flex-col gap-10 lg:col-span-4 lg:mt-20">
              <figure className="m-0" data-reveal style={{ ['--delay' as string]: '80ms' }}>
                <img
                  src="/images/deluxe-twin-room-2d62c9.jpg"
                  alt="Deluxe Twin room configured with two single beds at Dhigurah Dhonveli Boutique"
                  width={576}
                  height={768}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="mt-4">
                  <span className="display-face block text-2xl text-[var(--ink)]">
                    Deluxe Double or Twin
                  </span>
                  <span className="mt-1 block text-sm text-[var(--accent)]">
                    17 m² · Flexible King or 2 Singles · From $75/night
                  </span>
                  <span className="mt-2 block text-base text-[var(--muted)]">
                    Tailored for dive partners, friends, or families booking two adjoining rooms.
                  </span>
                </figcaption>
              </figure>

              <figure className="m-0" data-reveal style={{ ['--delay' as string]: '140ms' }}>
                <img
                  src="/images/private-sitting-patio-344895.jpg"
                  alt="Private shaded patio table and chairs outside guest room"
                  width={576}
                  height={768}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="mt-3 text-sm text-[var(--muted)]">
                  Private front sitting patio outside every room for morning coffee and drying dive
                  gear.
                </figcaption>
              </figure>
            </div>

            {/* Print 3 — Far right bath & palm detail */}
            <div className="flex flex-col gap-8 lg:col-span-3 lg:mt-8">
              <figure className="m-0" data-reveal style={{ ['--delay' as string]: '120ms' }}>
                <img
                  src="/images/ensuite-bathroom-9f7770.jpg"
                  alt="Modern tiled en-suite bathroom with ceramic basin and mirror"
                  width={576}
                  height={768}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover"
                />
                <figcaption className="mt-3 text-sm text-[var(--muted)]">
                  Clean tiled en-suite bathrooms; request our open-air starry-sky shower room when
                  booking direct.
                </figcaption>
              </figure>
              <figure className="m-0" data-reveal style={{ ['--delay' as string]: '180ms' }}>
                <img
                  src="/images/palm-guesthouse-frontage-d9970a.jpg"
                  alt="Coconut palm tree rising in front of Dhigurah Dhonveli Boutique"
                  width={576}
                  height={768}
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
              </figure>
            </div>
          </div>
        </section>

        {/* SECTION 3 — ONE LIVE THING: Direct Stay & Airport Transfer Estimator */}
        <section
          id="stay"
          className="page-frame scroll-mt-24 bg-[var(--paper)] py-24 md:py-32"
          aria-labelledby="stay-heading"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2
                id="stay-heading"
                className="display-face m-0 text-[var(--ink)]"
                style={{ fontSize: 'var(--step-head)' }}
                data-reveal
              >
                Plan your direct stay
              </h2>
              <p className="mt-5 max-w-[42ch] text-base text-[var(--muted)]">
                Skip third-party booking commissions. Build your stay, airport transfer, and South
                Ari ocean excursions below to message Mueed directly on WhatsApp or email with
                daily breakfast included.
              </p>

              <div className="mt-8 space-y-6">
                <div>
                  <p className="m-0 text-sm font-medium text-[var(--ink)]">Room category</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {ROOMS.map((room) => (
                      <button
                        key={room.id}
                        type="button"
                        className="btn-option"
                        data-active={selectedRoomId === room.id}
                        onClick={() => setSelectedRoomId(room.id)}
                      >
                        {room.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="m-0 text-sm font-medium text-[var(--ink)]">Travel season</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="btn-option"
                      data-active={season === 'peak'}
                      onClick={() => setSeason('peak')}
                    >
                      Peak Season (Nov – Apr)
                    </button>
                    <button
                      type="button"
                      className="btn-option"
                      data-active={season === 'low'}
                      onClick={() => setSeason('low')}
                    >
                      Green Season (May – Oct)
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[var(--bg)] p-4">
                    <span className="block text-sm text-[var(--muted)]">Nights</span>
                    <div className="mt-2 flex items-center justify-between">
                      <button
                        type="button"
                        aria-label="Decrease nights"
                        onClick={() => setNights((n) => Math.max(1, n - 1))}
                        className="inline-flex h-9 w-9 items-center justify-center bg-[var(--paper)] text-lg text-[var(--ink)] active:scale-95"
                      >
                        −
                      </button>
                      <span className="tabular-nums text-lg font-medium text-[var(--ink)]">
                        {nights}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase nights"
                        onClick={() => setNights((n) => Math.min(14, n + 1))}
                        className="inline-flex h-9 w-9 items-center justify-center bg-[var(--paper)] text-lg text-[var(--ink)] active:scale-95"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="bg-[var(--bg)] p-4">
                    <span className="block text-sm text-[var(--muted)]">Rooms (2 guests each)</span>
                    <div className="mt-2 flex items-center justify-between">
                      <button
                        type="button"
                        aria-label="Decrease rooms"
                        onClick={() => setRoomsCount((r) => Math.max(1, r - 1))}
                        className="inline-flex h-9 w-9 items-center justify-center bg-[var(--paper)] text-lg text-[var(--ink)] active:scale-95"
                      >
                        −
                      </button>
                      <span className="tabular-nums text-lg font-medium text-[var(--ink)]">
                        {roomsCount}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase rooms"
                        onClick={() => setRoomsCount((r) => Math.min(5, r + 1))}
                        className="inline-flex h-9 w-9 items-center justify-center bg-[var(--paper)] text-lg text-[var(--ink)] active:scale-95"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="m-0 text-sm font-medium text-[var(--ink)]">Airport transfer from MLE</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="btn-option"
                      data-active={transfer === 'speedboat'}
                      onClick={() => setTransfer('speedboat')}
                    >
                      Direct Speedboat Ferry
                    </button>
                    <button
                      type="button"
                      className="btn-option inline-flex items-center gap-2"
                      data-active={transfer === 'flight'}
                      onClick={() => setTransfer('flight')}
                    >
                      <Icons8Icon name="airplane" color={transfer === 'flight' ? 'ffffff' : '1f5c49'} size={16} />
                      20 min Flight (VAM) + Boat
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Optional excursions + live direct estimate summary */}
            <div className="lg:col-span-7">
              <div className="bg-[var(--bg)] p-7 md:p-10" aria-live="polite">
                <p className="m-0 inline-flex items-center gap-2 text-sm font-medium text-[var(--ink)]">
                  <Icons8Icon name="beach" color="1f5c49" size={16} />
                  Add South Ari excursions (optional)
                </p>

                <div className="mt-4 flex flex-col gap-3">
                  {EXCURSIONS.map((exc) => {
                    const active = selectedExcursions.includes(exc.id);
                    return (
                      <button
                        key={exc.id}
                        type="button"
                        onClick={() => toggleExcursion(exc.id)}
                        aria-pressed={active}
                        className={`flex w-full items-start justify-between gap-4 p-4 text-left transition-colors duration-200 ${
                          active ? 'bg-[var(--paper)]' : 'bg-transparent hover:bg-[#e5e2da]'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center text-sm ${
                              active
                                ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                                : 'bg-[var(--surface)] text-[var(--muted)]'
                            }`}
                            aria-hidden="true"
                          >
                            {active ? <Check className="h-3.5 w-3.5" /> : '+'}
                          </span>
                          <div>
                            <span className="block text-base font-medium text-[var(--ink)]">
                              {exc.name}
                            </span>
                            <span className="mt-0.5 block text-sm text-[var(--muted)]">
                              {exc.duration}
                            </span>
                          </div>
                        </div>
                        <span className="tabular-nums shrink-0 text-base font-medium text-[var(--ink)]">
                          ${exc.price} / guest
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-8 space-y-2 bg-[var(--paper)] p-6">
                  <div className="flex justify-between text-base">
                    <span className="inline-flex items-center gap-2 text-[var(--muted)]">
                      <Icons8Icon name="restaurant" color="1f5c49" size={16} />
                      {roomsCount}× {activeRoom.name} ({nights} nights · breakfast included)
                    </span>
                    <span className="tabular-nums font-medium text-[var(--ink)]">
                      ${estimate.roomSubtotal}
                    </span>
                  </div>
                  <div className="flex justify-between text-base">
                    <span className="text-[var(--muted)]">
                      Selected excursions ({roomsCount * 2} guests)
                    </span>
                    <span className="tabular-nums font-medium text-[var(--ink)]">
                      ${estimate.excursionTotal}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between pt-4">
                    <div>
                      <span className="block text-base font-medium text-[var(--ink)]">
                        Direct Stay Estimate
                      </span>
                      <span className="tabular-nums block text-sm text-[var(--accent)]">
                        Save approx. ${estimate.otaSavings} vs typical OTA commissions
                      </span>
                    </div>
                    <span className="tabular-nums text-2xl font-medium text-[var(--ink)]">
                      ${estimate.grandTotal} USD
                    </span>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-primary w-full">
                    <Icons8Icon name="whatsapp" color="ffffff" size={18} />
                    Send Stay on WhatsApp
                  </a>
                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 bg-[var(--dark)] px-5 text-base font-medium text-[var(--dark-ink)] active:scale-95"
                  >
                    <Icons8Icon name="mail" color="f4f6f5" size={18} />
                    Email Mueed Directly
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4 — #dhonvelicafe: Prices like a menu beside food prints */}
        <section id="cafe" className="page-frame scroll-mt-24 py-24 md:py-32" aria-labelledby="cafe-heading">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <h2
                id="cafe-heading"
                className="display-face m-0 text-[var(--ink)]"
                style={{ fontSize: 'var(--step-head)' }}
                data-reveal
              >
                #dhonvelicafe kitchen
              </h2>
              <p className="mt-5 max-w-[44ch] text-base text-[var(--muted)]">
                Cooked to order from morning Maldivian mas huni to fresh grilled reef fish by
                candlelight. Open daily to both staying guests and island travelers.
              </p>

              <div className="mt-10 flex flex-col gap-7">
                {CAFE_HIGHLIGHTS.map(([title, note, desc], i) => (
                  <div key={title} data-reveal style={{ ['--delay' as string]: `${i * 60}ms` }}>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-xl font-medium text-[var(--ink)]">{title}</span>
                      <span className="tabular-nums shrink-0 text-base text-[var(--accent)]">
                        {note}
                      </span>
                    </div>
                    <p className="mt-1.5 mb-0 max-w-[48ch] text-base text-[var(--muted)]">{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-12 gap-4 lg:col-span-6">
              <figure className="col-span-7 m-0" data-reveal>
                <img
                  src="/images/maldivian-breakfast-mashuni-45dab1.jpg"
                  alt="Traditional Maldivian breakfast of mas huni, roshi flatbread, omelette, and fresh watermelon at Dhigurah Dhonveli Boutique"
                  width={900}
                  height={1600}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover"
                />
              </figure>
              <figure className="col-span-5 mt-12 m-0" data-reveal style={{ ['--delay' as string]: '100ms' }}>
                <img
                  src="/images/dhonveli-cafe-spread-06da5d.jpg"
                  alt="Freshly prepared island dining spread at #dhonvelicafe"
                  width={626}
                  height={900}
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover"
                />
              </figure>
            </div>
          </div>
        </section>

        {/* SECTION 5 — Deep twilight band: Whale Sharks, Turtles & Bioluminescence */}
        <section
          id="ocean"
          className="page-frame scroll-mt-24 bg-[var(--dark)] py-24 text-[var(--dark-ink)] md:py-32"
          aria-labelledby="ocean-heading"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <h2
                id="ocean-heading"
                className="display-face m-0 text-[var(--dark-ink)]"
                style={{ fontSize: 'var(--step-head)' }}
                data-reveal
              >
                South Ari marine life
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="m-0 max-w-[46ch] text-base text-[var(--dark-muted)]">
                Dhigurah sits right beside the South Ari Marine Protected Area. Join Muaz and
                @dhigurahtours for whale sharks, reef mantas, sea turtles, and glowing night shores.
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
            <figure className="m-0 md:col-span-5" data-reveal>
              <img
                src="/images/whale-shark-safari-e9b7ca.jpg"
                alt="Guest swimming peacefully alongside a giant whale shark off Dhigurah"
                width={768}
                height={768}
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
              <figcaption className="mt-4 text-sm text-[var(--dark-muted)]">
                Year-round whale shark safaris with masks, fins, and underwater captures included.
              </figcaption>
            </figure>

            <figure className="m-0 md:col-span-4 md:mt-16" data-reveal style={{ ['--delay' as string]: '90ms' }}>
              <img
                src="/images/bioluminescent-shoreline-04ff87.jpg"
                alt="Evening string-lit sandy lane and whale shark mural outside Dhigurah Dhonveli Boutique"
                width={1200}
                height={1600}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover"
              />
              <figcaption className="mt-4 text-sm text-[var(--dark-muted)]">
                Warm lantern-lit sandy lanes outside our boutique, fifty meters from Dhigurah’s shore.
              </figcaption>
            </figure>

            <figure className="m-0 md:col-span-3 md:mt-6" data-reveal style={{ ['--delay' as string]: '150ms' }}>
              <img
                src="/images/sea-turtle-snorkel-group-c55aab.jpg"
                alt="Snorkelers floating calmly above a green sea turtle on a guided Dhigurah reef trip"
                width={432}
                height={768}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover"
              />
              <figcaption className="mt-4 text-sm text-[var(--dark-muted)]">
                Guided reef drifts with sea turtles, manta rays, and vibrant South Ari corals.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* SECTION 6 — Testimonial: Portrait and offset quotation */}
        <section className="page-frame bg-[var(--paper)] py-24 md:py-32" aria-labelledby="guests-heading">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5" data-reveal>
              <img
                src="/images/whale-shark-close-encounter-a20bda.jpg"
                alt="Close encounter with a whale shark during a Dhigurah Dhonveli Boutique excursion"
                width={432}
                height={768}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <h2
                id="guests-heading"
                className="display-face m-0 text-[var(--ink)]"
                style={{ fontSize: 'var(--step-head)' }}
                data-reveal
              >
                Guest notes
              </h2>
              <blockquote
                className="mt-8 mb-0 max-w-[36ch] text-[1.35rem] leading-[1.4] text-[var(--ink)] md:text-[1.75rem]"
                data-reveal
                style={{ ['--delay' as string]: '70ms' }}
              >
                “The rooms are new, and the bathroom is huge with an open-air shower under the
                starry sky.”
              </blockquote>
              <p className="mt-4 text-sm text-[var(--accent)]">
                Alessandro Antonelli · Google Maps (5 / 5)
              </p>

              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <figure className="m-0 bg-[var(--bg)] p-6" data-reveal style={{ ['--delay' as string]: '110ms' }}>
                  <blockquote className="m-0 text-base text-[var(--ink)]">
                    “A little gem. The staff is beyond kind from ferry pickup to drop-off.”
                  </blockquote>
                  <figcaption className="mt-3 text-sm text-[var(--muted)]">
                    Stefanie, USA · Booking.com
                  </figcaption>
                </figure>
                <figure className="m-0 bg-[var(--bg)] p-6" data-reveal style={{ ['--delay' as string]: '160ms' }}>
                  <blockquote className="m-0 text-base text-[var(--ink)]">
                    “Delicious breakfast served by lovely Rauna every morning. Fish for dinner was
                    divine.”
                  </blockquote>
                  <figcaption className="mt-3 text-sm text-[var(--muted)]">
                    Miroslava, Australia · Agoda (9.6/10)
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7 — FAQ: Wide heading, indented questions */}
        <section id="faq" className="page-frame scroll-mt-24 py-24 md:py-32" aria-labelledby="faq-heading">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2
                id="faq-heading"
                className="display-face m-0 text-[var(--ink)]"
                style={{ fontSize: 'var(--step-head)' }}
                data-reveal
              >
                Transfers &amp; arrival
              </h2>
              <p className="mt-4 max-w-[34ch] text-base text-[var(--muted)]">
                Direct answers on reaching Dhigurah from Velana International Airport and planning
                your stay.
              </p>
            </div>
            <div className="flex flex-col gap-7 lg:col-span-7 lg:col-start-6">
              {FAQS.map((item, idx) => (
                <details
                  key={item.q}
                  open={idx === 0}
                  data-reveal
                  style={{ ['--delay' as string]: `${idx * 55}ms` }}
                >
                  <summary className="flex min-h-[44px] items-center justify-between gap-4 text-xl font-medium text-[var(--ink)]">
                    <span>{item.q}</span>
                    <ChevronDown className="faq-chev h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                  </summary>
                  <p className="mt-3 mb-0 max-w-[56ch] text-base leading-relaxed text-[var(--muted)]">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 8 — Footer: Name first, places under it */}
      <footer className="page-frame bg-[var(--dark)] pt-20 pb-10 text-[var(--dark-ink)] md:pt-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p
              className="display-face m-0 text-[var(--dark-ink)]"
              style={{ fontSize: 'var(--step-head)' }}
            >
              Dhigurah Dhonveli Boutique
            </p>
            <p className="mt-4 mb-0 max-w-[46ch] text-base text-[var(--dark-muted)]">
              {PROPERTY.address} · {PROPERTY.distance}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-primary">
              <Icons8Icon name="whatsapp" color="ffffff" size={18} />
              WhatsApp {PROPERTY.phoneDisplay}
            </a>
            <a
              href={mailtoHref}
              className="inline-flex min-h-[50px] items-center gap-2 bg-[var(--dark-surface)] px-5 text-base text-[var(--dark-ink)]"
            >
              <Icons8Icon name="mail" color="f4f6f5" size={18} />
              {PROPERTY.email}
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 text-sm text-[var(--dark-muted)]">
          <span>
            © 2026 Dhigurah Dhonveli Boutique · South Ari Atoll ·{' '}
            <a href="https://icons8.com" target="_blank" rel="noreferrer" className="underline hover:text-white">
              Icons by Icons8
            </a>
          </span>
          <div className="flex gap-6 text-[var(--dark-ink)]">
            <a href={PROPERTY.instagram} target="_blank" rel="noreferrer">
              @dhigurahdhonveliboutique
            </a>
            <a href={PROPERTY.excursionsIg} target="_blank" rel="noreferrer">
              @dhigurahtours
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
