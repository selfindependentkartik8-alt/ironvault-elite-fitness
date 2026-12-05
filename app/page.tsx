import Image from "next/image";
import Effects from "./Effects";
import JoinForm from "./JoinForm";

/* ----------------------------------------------------------------------------
   DATA
---------------------------------------------------------------------------- */
const INST = {
  name: "IronVault Elite Fitness",
  phone: "+91 98765 12340",
  raw: "919876512340",
  email: "hello@ironvaultfitness.in",
  address: "2nd Floor, The Mall Plaza, Near Victory Tunnel, Mall Road, Shimla, Himachal Pradesh 171001, India",
  map: "https://www.google.com/maps/search/?api=1&query=The+Mall+Plaza+Near+Victory+Tunnel+Mall+Road+Shimla+171001",
  instagram: "https://instagram.com/ironvaultfitness",
  facebook: "https://facebook.com/ironvaultfitness",
  youtube: "https://youtube.com/@ironvaultfitness",
};

const IMG = {
  hero: "/images/hero-gym.jpg",
  strength: "/images/strength.jpg",
  weightLoss: "/images/weight-loss.jpg",
  muscleGain: "/images/muscle-gain.jpg",
  functional: "/images/functional.jpg",
  pt: "/images/personal-training.jpg",
  yoga: "/images/yoga-studio.jpg",
  heavy: "/images/zone-heavy.jpg",
  cardio: "/images/zone-cardio.jpg",
  weights: "/images/zone-weights.jpg",
  lounge: "/images/zone-lounge.jpg",
};

const NAV = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Programs", "#programs"],
  ["Trainers", "#trainers"],
  ["Membership", "#membership"],
  ["Contact", "#contact"],
];

const PROGRAMS = [
  { n: "01", t: "Strength & Weight Training", d: "Build muscle, increase strength, and improve overall physical performance with structured resistance training.", img: IMG.strength, pos: "object-[18%_50%]" },
  { n: "02", t: "Weight Loss & Fat Burning", d: "Personalized workout routines combining cardio, resistance training, and fitness tracking to support sustainable fat loss.", img: IMG.weightLoss, pos: "object-center" },
  { n: "03", t: "Muscle Gain Program", d: "Structured hypertrophy training, progressive overload, and nutrition guidance to support muscle development.", img: IMG.muscleGain, pos: "object-center" },
  { n: "04", t: "Functional Training & HIIT", d: "Improve mobility, endurance, coordination, and athletic conditioning through high-intensity and functional workouts.", img: IMG.functional, pos: "object-[60%_50%]" },
  { n: "05", t: "Personal Training", d: "One-to-one coaching with personalized training schedules, technique correction, and progress monitoring.", img: IMG.pt, pos: "object-center" },
  { n: "06", t: "Yoga & Zumba", d: "Improve flexibility, balance, coordination, and overall wellness through guided group sessions.", img: IMG.yoga, pos: "object-center" },
];

const SERVICES = [
  "Personalized Diet Planning",
  "Online Fitness Coaching",
  "Body Composition Assessment",
  "Fitness Consultation",
  "Strength & Conditioning",
  "Beginner Fitness Programs",
];

const ZONES = [
  { t: "Heavy Weight Training Zone", img: IMG.heavy },
  { t: "Premium Cardio Zone", img: IMG.cardio },
  { t: "Dumbbell & Free Weights", img: IMG.weights },
  { t: "Recovery & Stretching Zone", img: IMG.lounge },
];
const ALL_ZONES = [
  "Heavy Weight Training Zone",
  "Premium Cardio Zone",
  "Functional Training Arena",
  "CrossFit & HIIT Zone",
  "Personal Training Studio",
  "Yoga & Zumba Studio",
  "Recovery & Stretching Zone",
];

const BRANDS = ["Life Fitness", "Technogym", "Hammer Strength", "Rogue Fitness", "Precor"];

const FACILITIES: [string, string][] = [
  ["Premium Cardio Zone", "Yes"],
  ["Dumbbell & Free Weights", "Yes"],
  ["Strength Machines", "Yes"],
  ["Functional Training Zone", "Yes"],
  ["AC Workout Area", "Yes"],
  ["Personal Training Studio", "Yes"],
  ["Separate Changing Rooms", "Yes"],
  ["Lockers", "Yes"],
  ["Shower Facilities", "Yes"],
  ["Steam Room", "Yes"],
  ["Parking", "Yes"],
  ["Supplement Counter", "Yes"],
  ["Nutritionist", "Available"],
  ["Physiotherapist", "On appointment"],
  ["Music System", "Premium sound"],
];

const TRAINERS = [
  { n: "Rohit Malhotra", s: "Strength & Bodybuilding", y: "12 Years", c: "ISSA Certified Personal Trainer", img: "/images/trainer-rohit.jpg", pos: "object-[50%_20%]" },
  { n: "Sneha Kapoor", s: "Weight Loss & Women's Fitness", y: "8 Years", c: "ACE Certified Personal Trainer", img: "/images/trainer-sneha.jpg", pos: "object-[50%_15%]" },
  { n: "Vikram Singh", s: "Muscle Building & Hypertrophy", y: "10 Years", c: "ISSA Strength & Conditioning", img: "/images/trainer-vikram.jpg", pos: "object-[50%_20%]" },
  { n: "Karan Thakur", s: "CrossFit & Functional Training", y: "7 Years", c: "CrossFit Level 1", img: "/images/trainer-karan.jpg", pos: "object-[50%_18%]" },
  { n: "Meera Sharma", s: "Yoga & Flexibility", y: "9 Years", c: "Yoga Alliance RYT-200", img: "/images/trainer-meera.jpg", pos: "object-[50%_25%]" },
  { n: "Aditya Rana", s: "Cardio & Endurance", y: "6 Years", c: "ACE Fitness Specialist", img: "/images/trainer-aditya.jpg", pos: "object-[50%_20%]" },
];

const TRANSFORMS = [
  { n: "Rahul Sharma", from: 98, to: 82, m: "6 Months" },
  { n: "Aman Verma", from: 58, to: 68, m: "8 Months" },
  { n: "Priya Thakur", from: 82, to: 68, m: "7 Months" },
  { n: "Karan Mehta", from: 90, to: 76, m: "6 Months" },
];

const PLANS = [
  { name: "Starter", term: "Monthly", price: "1,999", per: "Per month", pm: null as string | null, feats: ["Full gym access", "Cardio and weight training", "Locker access", "Fitness assessment"], hot: false },
  { name: "Pro", term: "Quarterly", price: "4,999", per: "3 months", pm: "1,666", feats: ["All Starter benefits", "Two fitness consultations", "Group training classes", "Monthly progress tracking"], hot: true },
  { name: "Elite", term: "Half Yearly", price: "8,999", per: "6 months", pm: "1,500", feats: ["All Pro benefits", "Three personal training sessions", "Nutrition consultation", "Priority group class booking"], hot: false },
  { name: "Black", term: "Annual", price: "14,999", per: "12 months", pm: "1,250", feats: ["All Elite benefits", "Six personal training sessions", "Quarterly fitness assessments", "Exclusive member merchandise", "Priority support"], hot: false },
];

const EXTRAS: [string, string][] = [
  ["Admission Fee", "₹500"],
  ["Personal Training", "₹5,000/month"],
  ["Couple Membership", "₹26,999/year"],
  ["Student Discount", "10%"],
  ["Free Trial", "1 Day"],
  ["Diet Consultation", "₹799/session"],
  ["Online Coaching", "₹2,499/month"],
  ["Personalized Diet Plan", "₹999/month"],
];

const REVIEWS = [
  { n: "Rahul Sharma", q: "IronVault completely changed my approach towards fitness. The trainers are knowledgeable, equipment is excellent, and the atmosphere keeps me motivated." },
  { n: "Priya Thakur", q: "I joined for weight loss and found a supportive environment. The female trainers and personalized workout plans are amazing." },
  { n: "Aman Verma", q: "The strength training section is fantastic. There is plenty of professional equipment and the trainers genuinely focus on proper technique." },
  { n: "Simran Kapoor", q: "The gym is clean, spacious and has everything I need. The group fitness classes are also a great experience." },
  { n: "Karan Mehta", q: "I have seen great improvements in my strength and endurance. The personal trainers are extremely supportive." },
  { n: "Neha Sharma", q: "A premium gym with excellent facilities, friendly staff and a motivating environment. Definitely a great place to work on yourself." },
];

const GALLERY = [
  { img: IMG.heavy, t: "Heavy Zone" },
  { img: IMG.functional, t: "Functional Arena" },
  { img: IMG.cardio, t: "Cardio Zone" },
  { img: IMG.muscleGain, t: "Muscle Gain" },
  { img: IMG.weights, t: "Free Weights" },
  { img: IMG.weightLoss, t: "Fat Burning" },
  { img: IMG.lounge, t: "Recovery Lounge" },
  { img: IMG.yoga, t: "Yoga Studio" },
];

const HOURS: [string, string][] = [
  ["Monday", "5 AM – 10 PM"],
  ["Tuesday", "5 AM – 10 PM"],
  ["Wednesday", "5 AM – 10 PM"],
  ["Thursday", "5 AM – 10 PM"],
  ["Friday", "5 AM – 10 PM"],
  ["Saturday", "6 AM – 9 PM"],
  ["Sunday", "7 AM – 1 PM"],
];

const FAQS: [string, string][] = [
  ["Do you offer a free trial workout?", "Yes, we offer one complimentary trial session for new visitors."],
  ["Are beginners welcome?", "Absolutely! Our trainers help beginners with workout techniques, equipment usage and personalized fitness plans."],
  ["Is there a separate ladies' workout time?", "Yes, exclusive ladies' workout hours are available from 11 AM to 2 PM, Monday to Saturday."],
  ["Do you provide personal trainers?", "Yes, certified trainers are available for personalized one-to-one coaching."],
  ["Can I join for only one month?", "Yes, our Starter monthly membership is available for ₹1,999."],
  ["Do you provide diet plans?", "Yes, personalized nutrition and diet consultation services are available."],
  ["Is parking available?", "Yes, dedicated member parking is available."],
  ["Can couples join together?", "Yes, we offer a special annual couple membership for ₹26,999."],
  ["What should I bring for my first workout?", "Bring comfortable workout clothes, sports shoes, a water bottle and a towel."],
  ["Do you provide online coaching?", "Yes, online fitness coaching is available at ₹2,499 per month."],
  ["Can I freeze my membership?", "Yes, eligible memberships can be paused for up to 15 days with prior approval."],
  ["Is there a joining fee?", "Yes, a one-time admission fee of ₹500 applies."],
];

/* ----------------------------------------------------------------------------
   SMALL HELPERS
---------------------------------------------------------------------------- */
function Photo({
  src,
  alt,
  className = "",
  imgClass = "",
  priority = false,
  sizes = "100vw",
}: {
  src: string;
  alt: string;
  className?: string;
  imgClass?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        loading={priority ? "eager" : undefined}
        className={`object-cover ${imgClass}`}
      />
    </div>
  );
}

function Heading({ kicker, children, sub }: { kicker: string; children: React.ReactNode; sub?: string }) {
  return (
    <div data-reveal className="max-w-3xl">
      <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.35em] text-[#FF6B35]">
        <span className="h-px w-10 bg-gradient-to-r from-[#F04438] to-[#FF6B35]" />
        {kicker}
      </p>
      <h2 className="font-[family-name:var(--font-display)] text-5xl leading-[0.95] tracking-wide sm:text-6xl lg:text-7xl">
        {children}
      </h2>
      {sub && <p className="mt-5 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">{sub}</p>}
    </div>
  );
}

const ARROW = (
  <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true">
    &rarr;
  </span>
);

const btnPrimary =
  "group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#F04438] to-[#FF6B35] px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white transition duration-300 hover:scale-[1.04] hover:shadow-[0_10px_45px_-6px_rgba(240,68,56,0.85)]";
const btnGhost =
  "group inline-flex items-center justify-center gap-3 rounded-full border border-white/25 px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white transition duration-300 hover:border-[#F04438] hover:bg-white/5";

function Words({ text, start = 0, gradientFrom = -1 }: { text: string; start?: number; gradientFrom?: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="hw mr-[0.22em] inline-block overflow-hidden align-bottom last:mr-0">
          <span
            className={`hw-in inline-block ${
              gradientFrom >= 0 && i >= gradientFrom
                ? "bg-gradient-to-r from-[#F04438] to-[#FF6B35] bg-clip-text text-transparent"
                : ""
            }`}
            style={{ "--d": `${start + i * 0.14}s` } as React.CSSProperties}
          >
            {w}
          </span>
        </span>
      ))}
    </>
  );
}

/* ----------------------------------------------------------------------------
   PAGE
---------------------------------------------------------------------------- */
export default function Home() {
  return (
    <main className="overflow-x-clip bg-[#111111]">
      <style>{CSS}</style>
      <Effects />

      {/* PRELOADER */}
      <div className="pre fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0b0b0b]" aria-hidden="true">
        <p className="font-[family-name:var(--font-display)] text-5xl tracking-[0.2em] sm:text-7xl">
          IRON<span className="text-[#F04438]">VAULT</span>
        </p>
        <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.5em] text-white/50">Elite Fitness</p>
        <div className="mt-8 h-[3px] w-56 overflow-hidden rounded-full bg-white/10">
          <div className="pre-bar h-full w-full origin-left bg-gradient-to-r from-[#F04438] to-[#FF6B35]" />
        </div>
      </div>

      {/* HEADER */}
      <header id="site-header" data-compact="false" className="fixed inset-x-0 top-0 z-50">
        <div className="hdr mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#home" className="font-[family-name:var(--font-display)] text-2xl leading-none tracking-[0.15em] sm:text-3xl">
            IRON<span className="text-[#F04438]">VAULT</span>
          </a>
          <nav className="hidden items-center gap-9 lg:flex">
            {NAV.map(([l, h]) => (
              <a key={h} href={h} className="navlink text-xs font-semibold uppercase tracking-[0.2em] text-white/75 transition hover:text-white">
                {l}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href="#join" data-magnetic className="hidden rounded-full bg-gradient-to-r from-[#F04438] to-[#FF6B35] px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] transition-shadow duration-300 hover:shadow-[0_8px_30px_-6px_rgba(240,68,56,0.9)] sm:inline-block">
              Join Now
            </a>
            <details className="menu relative lg:hidden">
              <summary className="flex h-11 w-11 cursor-pointer list-none flex-col items-center justify-center gap-1.5 rounded-full border border-white/20 bg-black/40 [&::-webkit-details-marker]:hidden">
                <span className="h-0.5 w-5 bg-white" />
                <span className="h-0.5 w-5 bg-white" />
                <span className="sr-only">Menu</span>
              </summary>
              <div className="absolute right-0 top-14 w-64 rounded-2xl border border-white/10 bg-[#161616]/95 p-3 shadow-2xl backdrop-blur">
                {NAV.map(([l, h]) => (
                  <a key={h} href={h} className="block rounded-xl px-4 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-white/80 hover:bg-white/5 hover:text-white">
                    {l}
                  </a>
                ))}
                <a href="#join" className="mt-2 block rounded-xl bg-gradient-to-r from-[#F04438] to-[#FF6B35] px-4 py-3 text-center text-sm font-bold uppercase tracking-[0.15em]">
                  Join Now
                </a>
              </div>
            </details>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden">
        <div data-parallax="0.25" className="absolute inset-x-0 -top-10 bottom-[-12%] will-change-transform">
          <Photo src={IMG.hero} alt="IronVault Elite Fitness training floor" priority className="hero-zoom absolute inset-0" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/70 to-[#111111]/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-[#111111]/50" />

        <div className="relative mx-auto w-full max-w-7xl px-5 pb-24 pt-32 sm:px-8">
          <p className="hero-fade mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.4em] text-[#FF6B35]" style={{ "--d": "1.9s" } as React.CSSProperties}>
            <span className="h-px w-12 bg-[#FF6B35]" />
            Elite Fitness &amp; Performance Centre · Shimla
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-[length:clamp(4.2rem,15vw,12rem)] leading-[0.86] tracking-wide text-white">
            <span className="block">
              <Words text="BUILT NOT" start={1.7} />
            </span>
            <span className="block">
              <Words text="BORN." start={2.0} gradientFrom={0} />
            </span>
          </h1>
          <p className="hero-fade mt-8 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl" style={{ "--d": "2.4s" } as React.CSSProperties}>
            Train Hard. Stay Strong. Become Unstoppable.
          </p>
          <div className="hero-fade mt-10 flex flex-wrap gap-4" style={{ "--d": "2.6s" } as React.CSSProperties}>
            <a href="#join" data-magnetic className={btnPrimary}>
              Start free trial {ARROW}
            </a>
            <a href="#membership" className={btnGhost}>
              View plans {ARROW}
            </a>
          </div>
        </div>

        <div className="hero-fade absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-bold uppercase tracking-[0.4em] text-white/50 sm:flex" style={{ "--d": "3s" } as React.CSSProperties}>
          Scroll
          <span className="scroll-line h-10 w-px bg-gradient-to-b from-[#FF6B35] to-transparent" />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div data-reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Photo src={IMG.heavy} alt="Heavy weight training zone at IronVault" sizes="(min-width:1024px) 45vw, 100vw" className="absolute inset-0" imgClass="zoom" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-8 -right-2 hidden h-48 w-44 overflow-hidden rounded-2xl border-4 border-[#111111] shadow-2xl sm:block lg:-right-8 lg:h-56 lg:w-52">
              <Photo src={IMG.pt} alt="Personal training session" sizes="220px" className="absolute inset-0" imgClass="object-[38%_50%]" />
            </div>
            <div className="absolute -left-3 top-8 rounded-2xl bg-gradient-to-br from-[#F04438] to-[#FF6B35] px-5 py-4 shadow-xl">
              <p className="font-[family-name:var(--font-display)] text-4xl leading-none">2018</p>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em]">Established</p>
            </div>
          </div>

          <div>
            <Heading kicker="About IronVault">
              A PREMIUM FITNESS <span className="text-[#F04438]">DESTINATION.</span>
            </Heading>
            <div data-reveal style={{ "--d": "0.1s" } as React.CSSProperties} className="mt-8 space-y-5 text-base leading-relaxed text-white/65 sm:text-lg">
              <p>
                IronVault Elite Fitness is a premium fitness destination designed for individuals who want to transform their bodies, improve strength, and build a healthier lifestyle.
              </p>
              <p>
                Founded in 2018, IronVault combines world-class training equipment, experienced fitness professionals, personalized coaching, and a motivating workout environment.
              </p>
              <p className="border-l-2 border-[#F04438] pl-5 text-white">
                Our philosophy is simple: consistency creates results, discipline creates strength, and every workout takes you one step closer to your goals.
              </p>
            </div>
            <div data-reveal style={{ "--d": "0.2s" } as React.CSSProperties} className="mt-8 flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 font-[family-name:var(--font-display)] text-xl text-[#FF6B35]">AR</span>
              <div>
                <p className="font-semibold">Arjun Rathore</p>
                <p className="text-xs uppercase tracking-[0.2em] text-white/50">Founder</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-[#202020] px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 lg:grid-cols-4">
          {[
            [1200, "+", "Active Members"],
            [8, "", "Expert Trainers"],
            [8500, "", "Sq. Ft. Facility"],
            [7, "+", "Years of Experience"],
          ].map(([v, s, l], i) => (
            <div key={String(l)} data-reveal style={{ "--d": `${i * 0.1}s` } as React.CSSProperties} className="px-3 text-center lg:border-r lg:border-white/10 lg:last:border-r-0">
              <p className="bg-gradient-to-b from-white to-white/60 bg-clip-text font-[family-name:var(--font-display)] text-6xl leading-none text-transparent sm:text-7xl">
                <span data-count={v} data-suffix={s}>
                  {Number(v).toLocaleString("en-IN")}
                  {s}
                </span>
              </p>
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.3em] text-[#FF6B35]">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROGRAMS */}
      <section id="programs" className="px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <Heading kicker="Programs" sub="Six focused programs, each built around structured coaching and measurable progress.">
            TRAIN FOR <span className="text-[#F04438]">YOUR</span> GOAL.
          </Heading>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.map((p, i) => (
              <article
                key={p.n}
                data-reveal
                style={{ "--d": `${(i % 3) * 0.1}s` } as React.CSSProperties}
                className="card group relative overflow-hidden rounded-3xl border border-white/10 bg-[#181818] transition duration-500 hover:-translate-y-2 hover:border-[#F04438]/70 hover:shadow-[0_20px_60px_-20px_rgba(240,68,56,0.55)]"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Photo src={p.img} alt={p.t} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="absolute inset-0" imgClass={`zoom ${p.pos}`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/20 to-transparent" />
                  <span className="absolute left-5 top-4 font-[family-name:var(--font-display)] text-5xl text-white/90">{p.n}</span>
                </div>
                <div className="p-6 pt-3">
                  <h3 className="font-[family-name:var(--font-display)] text-3xl tracking-wide">{p.t}</h3>
                  <span className="mt-3 block h-0.5 w-10 bg-gradient-to-r from-[#F04438] to-[#FF6B35] transition-all duration-500 group-hover:w-24" />
                  <p className="mt-4 text-sm leading-relaxed text-white/60">{p.d}</p>
                </div>
              </article>
            ))}
          </div>

          <div data-reveal className="mt-12 flex flex-wrap items-center gap-3">
            <span className="mr-2 text-xs font-bold uppercase tracking-[0.25em] text-white/50">Also included</span>
            {SERVICES.map((s) => (
              <span key={s} className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white/75 transition hover:border-[#F04438] hover:text-white">
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FACILITIES */}
      <section id="facilities" className="bg-[#202020] px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <Heading kicker="Facilities & Equipment" sub="8,500 sq. ft. across 2 floors. Room for 100 members at a time, men and women, couples welcome.">
            WORLD-CLASS <span className="text-[#F04438]">GEAR.</span>
          </Heading>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ZONES.map((z, i) => (
              <div key={z.t} data-reveal style={{ "--d": `${i * 0.1}s` } as React.CSSProperties} className="group relative aspect-[3/4] overflow-hidden rounded-2xl">
                <Photo src={z.img} alt={z.t} sizes="(min-width:1024px) 25vw, 50vw" className="absolute inset-0" imgClass="zoom" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="mb-3 block h-0.5 w-8 bg-[#F04438] transition-all duration-500 group-hover:w-20" />
                  <p className="font-[family-name:var(--font-display)] text-2xl leading-tight tracking-wide">{z.t}</p>
                </div>
              </div>
            ))}
          </div>

          <div data-reveal className="mt-8 flex flex-wrap gap-3">
            {ALL_ZONES.map((z) => (
              <span key={z} className="rounded-full bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white/70">
                {z}
              </span>
            ))}
          </div>

          <div className="mt-14 overflow-hidden border-y border-white/10 py-6">
            <div className="marquee marquee-slow flex w-max">
              {[0, 1].map((k) => (
                <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
                  {BRANDS.concat(BRANDS).map((b, i) => (
                    <span key={i} className="flex items-center font-[family-name:var(--font-display)] text-4xl uppercase tracking-[0.15em] text-white/30 sm:text-5xl">
                      {b}
                      <span className="mx-10 text-[#F04438]/70">/</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div data-reveal className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {FACILITIES.map(([f, v]) => (
              <div key={f} className="flex items-center justify-between border-b border-white/10 py-4 text-sm">
                <span className="text-white/75">{f}</span>
                <span className="flex items-center gap-2 font-semibold text-[#FF6B35]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F04438]" />
                  {v}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAINERS */}
      <section id="trainers" className="px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <Heading kicker="Trainers & Coaches" sub="Certified professionals with years of floor experience, focused on proper technique and real progress.">
            MEET YOUR <span className="text-[#F04438]">COACHES.</span>
          </Heading>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TRAINERS.map((t, i) => (
              <article key={t.n} data-reveal style={{ "--d": `${(i % 3) * 0.1}s` } as React.CSSProperties} className="group relative aspect-[4/5] overflow-hidden rounded-3xl bg-[#181818]">
                <Photo src={t.img} alt={`${t.n}, ${t.s}`} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="absolute inset-0" imgClass={`zoom-sm ${t.pos}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-[family-name:var(--font-display)] text-4xl tracking-wide">{t.n}</h3>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-[0.12em] text-[#FF6B35]">{t.s}</p>
                  <div className="tinfo mt-4 border-t border-white/20 pt-4 text-sm text-white/75">
                    <p>{t.y} experience</p>
                    <p className="mt-1">{t.c}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSFORMATIONS */}
      <section className="bg-[#202020] px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <Heading kicker="Transformations" sub="Every transformation starts with a decision to become better.">
            REAL EFFORT. INCREDIBLE <span className="text-[#F04438]">TRANSFORMATIONS.</span>
          </Heading>
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {TRANSFORMS.map((t, i) => {
              const max = 110;
              const loss = t.to < t.from;
              return (
                <div key={t.n} data-reveal style={{ "--d": `${(i % 2) * 0.1}s` } as React.CSSProperties} className="rounded-3xl border border-white/10 bg-[#161616] p-7 transition duration-300 hover:border-[#F04438]/60">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-[family-name:var(--font-display)] text-3xl tracking-wide">{t.n}</p>
                      <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/50">{t.m}</p>
                    </div>
                    <p className="rounded-full bg-gradient-to-r from-[#F04438] to-[#FF6B35] px-4 py-1.5 text-sm font-bold">
                      {loss ? "−" : "+"}
                      {Math.abs(t.from - t.to)} kg
                    </p>
                  </div>
                  <div className="mt-7 space-y-5">
                    {[
                      ["Before", t.from, "bg-white/30"],
                      ["After", t.to, "bg-gradient-to-r from-[#F04438] to-[#FF6B35]"],
                    ].map(([l, w, c]) => (
                      <div key={String(l)}>
                        <div className="mb-2 flex justify-between text-xs font-bold uppercase tracking-[0.2em] text-white/60">
                          <span>{l}</span>
                          <span className="text-white">{w} kg</span>
                        </div>
                        <div className="h-3 overflow-hidden rounded-full bg-white/10">
                          <div className={`bar h-full rounded-full ${c}`} style={{ "--w": `${(Number(w) / max) * 100}%` } as React.CSSProperties} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-6 text-xs text-white/40">Sample member results shown for demonstration. Individual results vary.</p>
        </div>
      </section>

      {/* MEMBERSHIP */}
      <section id="membership" className="px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <Heading kicker="Membership" sub="Four plans, zero hidden surprises. Pick the commitment that fits your goal.">
            CHOOSE YOUR <span className="text-[#F04438]">PLAN.</span>
          </Heading>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((p, i) => (
              <div
                key={p.name}
                data-reveal
                style={{ "--d": `${i * 0.08}s` } as React.CSSProperties}
                className={`relative flex flex-col rounded-3xl border p-7 transition duration-500 hover:-translate-y-3 hover:border-[#F04438] hover:shadow-[0_25px_70px_-20px_rgba(240,68,56,0.65)] ${
                  p.hot ? "border-[#F04438] bg-gradient-to-b from-[#2a1512] to-[#181818]" : "border-white/10 bg-[#181818]"
                }`}
              >
                {p.hot && (
                  <span className="absolute -top-3 left-7 rounded-full bg-gradient-to-r from-[#F04438] to-[#FF6B35] px-4 py-1 text-[10px] font-bold uppercase tracking-[0.25em]">
                    Most popular
                  </span>
                )}
                <p className="font-[family-name:var(--font-display)] text-4xl tracking-wider">{p.name}</p>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#FF6B35]">{p.term}</p>
                <p className="mt-6 flex items-start font-[family-name:var(--font-display)] text-6xl leading-none">
                  <span className="mr-1 mt-1 text-2xl text-white/60">₹</span>
                  {p.price}
                </p>
                <p className="mt-2 text-sm text-white/50">
                  {p.per}
                  {p.pm && <span className="text-white/70"> · ₹{p.pm}/mo</span>}
                </p>
                <ul className="mt-6 flex-1 space-y-3 border-t border-white/10 pt-6 text-sm text-white/75">
                  {p.feats.map((f) => (
                    <li key={f} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F04438]" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="#join" className={`${p.hot ? btnPrimary : btnGhost} mt-8 !px-6 !py-3.5 !text-xs`}>
                  Choose {p.name} {ARROW}
                </a>
              </div>
            ))}
          </div>

          <div data-reveal className="mt-14 rounded-3xl border border-white/10 bg-[#161616] p-6 sm:p-8">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-white/50">Additional charges &amp; discounts</p>
            <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
              {EXTRAS.map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-3 border-b border-white/10 py-3 text-sm">
                  <span className="text-white/65">{k}</span>
                  <span className="whitespace-nowrap font-semibold text-white">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-[#202020] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Heading kicker="Member reviews">
            WHAT OUR MEMBERS <span className="text-[#F04438]">SAY.</span>
          </Heading>
        </div>
        <div data-drag className="drag no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          {REVIEWS.map((r) => (
            <figure key={r.n} className="flex w-[85vw] max-w-md shrink-0 snap-start flex-col rounded-3xl border border-white/10 bg-[#161616] p-8 transition duration-300 hover:border-[#F04438]/60">
              <span className="font-[family-name:var(--font-display)] text-7xl leading-none text-[#F04438]">&ldquo;</span>
              <blockquote className="-mt-4 flex-1 text-base leading-relaxed text-white/80">{r.q}</blockquote>
              <figcaption className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#F04438] to-[#FF6B35] font-[family-name:var(--font-display)] text-xl">
                  {r.n.split(" ").map((x) => x[0]).join("")}
                </span>
                <span>
                  <span className="block font-semibold">{r.n}</span>
                  <span className="block text-xs uppercase tracking-[0.2em] text-white/50">Member</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-4 px-5 text-xs uppercase tracking-[0.25em] text-white/35 sm:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">Drag or swipe &rarr;</p>
      </section>

      {/* GALLERY */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Heading kicker="Gallery">
            INSIDE THE <span className="text-[#F04438]">VAULT.</span>
          </Heading>
        </div>
        <div data-drag className="drag no-scrollbar mt-12 flex gap-5 overflow-x-auto px-5 pb-4 sm:px-8">
          {GALLERY.map((g) => (
            <div key={g.t} className="group relative h-[22rem] w-[72vw] max-w-sm shrink-0 overflow-hidden rounded-2xl sm:h-[28rem]">
              <Photo src={g.img} alt={g.t} sizes="400px" className="absolute inset-0" imgClass="zoom" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 font-[family-name:var(--font-display)] text-2xl tracking-wide">{g.t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#202020] px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1fr_1.5fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Heading kicker="FAQ" sub="Anything else? Message us on WhatsApp and we will reply the same day.">
              QUESTIONS, <span className="text-[#F04438]">ANSWERED.</span>
            </Heading>
          </div>
          <div data-reveal>
            {FAQS.map(([q, a]) => (
              <details key={q} className="faq group border-b border-white/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-base font-semibold sm:text-lg [&::-webkit-details-marker]:hidden">
                  {q}
                  <span className="relative h-7 w-7 shrink-0 rounded-full border border-white/25 transition duration-300 group-open:rotate-45 group-open:border-[#F04438] group-open:bg-[#F04438]">
                    <span className="absolute left-1/2 top-1/2 h-0.5 w-3 -translate-x-1/2 -translate-y-1/2 bg-white" />
                    <span className="absolute left-1/2 top-1/2 h-3 w-0.5 -translate-x-1/2 -translate-y-1/2 bg-white" />
                  </span>
                </summary>
                <p className="faq-a pb-6 pr-10 text-sm leading-relaxed text-white/65 sm:text-base">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-20 sm:px-8">
        <div data-reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#F04438] to-[#FF6B35] px-6 py-16 text-center sm:px-14 sm:py-24">
          <div className="cta-shine absolute inset-0" />
          <p className="relative text-xs font-bold uppercase tracking-[0.4em] text-white/80">Join the club</p>
          <h2 className="relative mt-4 font-[family-name:var(--font-display)] text-5xl leading-[0.95] sm:text-7xl lg:text-8xl">
            YOUR FIRST DAY IS ON US.
          </h2>
          <p className="relative mx-auto mt-5 max-w-xl text-lg text-white/90">Book a free 1-day trial and feel the IronVault difference.</p>
          <a href="#join" data-magnetic className="group relative mt-9 inline-flex items-center gap-3 rounded-full bg-[#111111] px-9 py-4 text-sm font-bold uppercase tracking-[0.2em] transition duration-300 hover:scale-[1.05]">
            Claim free trial {ARROW}
          </a>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-5 pb-24 pt-10 sm:px-8 sm:pb-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <Heading kicker="Contact">
              VISIT <span className="text-[#F04438]">IRONVAULT.</span>
            </Heading>
            <div data-reveal className="mt-10 space-y-6 text-base">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#FF6B35]">Address</p>
                <p className="mt-2 text-white/75">{INST.address}</p>
                <a href={INST.map} target="_blank" rel="noreferrer" className="group mt-3 inline-flex items-center gap-2 font-semibold text-white underline decoration-[#F04438] underline-offset-4">
                  View IronVault Location – Shimla {ARROW}
                </a>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#FF6B35]">Phone / WhatsApp</p>
                  <a href={`tel:+${INST.raw}`} className="mt-2 block text-white/75 hover:text-white">
                    {INST.phone}
                  </a>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#FF6B35]">Email</p>
                  <a href={`mailto:${INST.email}`} className="mt-2 block break-all text-white/75 hover:text-white">
                    {INST.email}
                  </a>
                </div>
              </div>
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#FF6B35]">Opening hours</p>
                <div className="rounded-2xl border border-white/10 bg-[#161616] px-5">
                  {HOURS.map(([d, t]) => (
                    <div key={d} className="flex justify-between border-b border-white/10 py-3 text-sm last:border-0">
                      <span className="text-white/65">{d}</span>
                      <span className="font-semibold">{t}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 rounded-xl bg-[#F04438]/10 px-4 py-3 text-sm text-white/80">
                  <span className="font-bold text-[#FF6B35]">Ladies exclusive hours:</span> 11 AM – 2 PM (Monday–Saturday)
                </p>
              </div>
              <div className="flex gap-3">
                {[
                  ["Instagram", INST.instagram],
                  ["Facebook", INST.facebook],
                  ["YouTube", INST.youtube],
                ].map(([l, h]) => (
                  <a key={l} href={h} target="_blank" rel="noreferrer" className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em] transition hover:border-[#F04438] hover:bg-[#F04438]/10">
                    {l}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div id="join" data-reveal className="scroll-mt-28 self-start rounded-3xl border border-white/10 bg-[#181818] p-6 sm:p-9">
            <h2 className="font-[family-name:var(--font-display)] text-4xl leading-[0.98] tracking-wide sm:text-5xl">
              TAKE THE FIRST STEP TOWARDS YOUR <span className="text-[#F04438]">STRONGER SELF.</span>
            </h2>
            <p className="mb-8 mt-4 text-sm leading-relaxed text-white/60">
              Tell us your fitness goals. Our team will help you choose the right training program.
            </p>
            <JoinForm whatsappNumber={INST.raw} />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#0b0b0b] px-5 pb-10 pt-16 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-[family-name:var(--font-display)] text-4xl tracking-[0.15em]">
              IRON<span className="text-[#F04438]">VAULT</span>
            </p>
            <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-white/50">Elite Fitness</p>
            <p className="mt-5 font-[family-name:var(--font-display)] text-2xl tracking-wider text-[#FF6B35]">Built Not Born.</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/50">
              The Mall Plaza, Near Victory Tunnel, Shimla 171001, India
            </p>
          </div>
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-white/50">Explore</p>
            <ul className="space-y-3 text-sm">
              {NAV.map(([l, h]) => (
                <li key={h}>
                  <a href={h} className="text-white/70 transition hover:text-[#FF6B35]">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-white/50">Follow us</p>
            <ul className="space-y-3 text-sm">
              <li><a href={INST.instagram} target="_blank" rel="noreferrer" className="text-white/70 hover:text-[#FF6B35]">Instagram · @ironvaultfitness</a></li>
              <li><a href={INST.facebook} target="_blank" rel="noreferrer" className="text-white/70 hover:text-[#FF6B35]">Facebook · IronVault Elite Fitness</a></li>
              <li><a href={INST.youtube} target="_blank" rel="noreferrer" className="text-white/70 hover:text-[#FF6B35]">YouTube · @ironvaultfitness</a></li>
              <li className="pt-2 text-white/50">{INST.phone}</li>
              <li className="text-white/50">{INST.email}</li>
              <li className="text-white/50">Mon–Sat 5 AM – 10 PM · Sun 7 AM – 1 PM</li>
            </ul>
          </div>
        </div>
        <p className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-xs text-white/35">
          © IronVault Elite Fitness &amp; Performance Centre. All rights reserved.
        </p>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a
        href={`https://wa.me/${INST.raw}?text=${encodeURIComponent("Hello IronVault Elite Fitness, I would like to know more about membership.")}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="wa fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-xl transition hover:scale-110"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-white" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.100-.6.800-.8 1-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.2-.4.200-.4.700-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 3 3 0 0 0-.9 2.200c0 1.300.9 2.600 1.100 2.800s1.900 2.900 4.600 4c2.200.9 2.600.7 3.100.7s1.500-.6 1.700-1.200.2-1.100.2-1.200-.2-.2-.5-.3z"/></svg>
      </a>
    </main>
  );
}

/* ----------------------------------------------------------------------------
   CSS (animations). Sirf transform/opacity use hota hai, isliye GPU-friendly.
---------------------------------------------------------------------------- */
const CSS = `
html{scroll-behavior:smooth}
main{color:#fff}
.no-scrollbar{scrollbar-width:none}.no-scrollbar::-webkit-scrollbar{display:none}

/* preloader */
.pre{animation:preOut .7s ease 1.5s forwards}
.pre-bar{animation:preBar 1.4s cubic-bezier(.65,0,.35,1) both}
@keyframes preBar{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes preOut{to{opacity:0;visibility:hidden;pointer-events:none}}

/* hero */
.hero-zoom{animation:heroZoom 2.8s cubic-bezier(.2,.7,.2,1) 1.2s both}
@keyframes heroZoom{from{transform:scale(1.3)}to{transform:scale(1)}}
.hw-in{transform:translateY(110%);animation:wordUp .9s cubic-bezier(.2,.8,.2,1) calc(var(--d,0s)) forwards}
@keyframes wordUp{to{transform:translateY(0)}}
.hero-fade{opacity:0;animation:fadeUp .9s ease var(--d,0s) forwards}
@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
.scroll-line{animation:scrollLine 1.8s ease-in-out infinite;transform-origin:top}
@keyframes scrollLine{0%{transform:scaleY(0)}50%{transform:scaleY(1)}100%{transform:scaleY(1);opacity:0}}

/* header */
#site-header{transition:background .4s,backdrop-filter .4s,box-shadow .4s}
.hdr{padding-top:1.4rem;padding-bottom:1.4rem;transition:padding .4s}
#site-header[data-compact="true"]{background:rgba(17,17,17,.82);backdrop-filter:blur(14px);box-shadow:0 1px 0 rgba(255,255,255,.08)}
#site-header[data-compact="true"] .hdr{padding-top:.7rem;padding-bottom:.7rem}
.navlink{position:relative}
.navlink::after{content:"";position:absolute;left:0;bottom:-6px;height:2px;width:100%;background:linear-gradient(90deg,#F04438,#FF6B35);transform:scaleX(0);transform-origin:left;transition:transform .35s}
.navlink:hover::after{transform:scaleX(1)}
.menu[open] summary{border-color:#F04438}

/* marquee */
.marquee{animation:marquee 28s linear infinite}
.marquee-slow{animation-duration:40s}
@keyframes marquee{to{transform:translateX(-50%)}}

/* scroll reveal (sirf JS chalne par hide hota hai) */
.fx [data-reveal]{opacity:0;transform:translateY(34px);transition:opacity .9s cubic-bezier(.2,.7,.2,1) var(--d,0s),transform .9s cubic-bezier(.2,.7,.2,1) var(--d,0s)}
.fx [data-reveal].in{opacity:1;transform:none}

/* image hover zoom */
.zoom{transition:transform .9s cubic-bezier(.2,.7,.2,1)}
.group:hover .zoom{transform:scale(1.07)}
.zoom-sm{transition:transform .9s cubic-bezier(.2,.7,.2,1)}
.group:hover .zoom-sm{transform:scale(1.04)}

/* trainer reveal */
.tinfo{max-height:0;opacity:0;overflow:hidden;margin-top:0;padding-top:0;border-color:transparent;transition:max-height .5s ease,opacity .5s ease,margin .5s ease,padding .5s ease}
.group:hover .tinfo,.group:focus-within .tinfo{max-height:110px;opacity:1;margin-top:1rem;padding-top:1rem;border-color:rgba(255,255,255,.2)}
@media (hover:none){.tinfo{max-height:110px;opacity:1;margin-top:1rem;padding-top:1rem;border-color:rgba(255,255,255,.2)}}

/* transformation bars */
.bar{width:var(--w);transition:width 1.5s cubic-bezier(.2,.7,.2,1) .25s}
.fx [data-reveal]:not(.in) .bar{width:0}

/* faq */
.faq-a{animation:faqIn .45s ease}
@keyframes faqIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}

/* drag scroll */
.drag{cursor:grab}
.drag.grabbing{cursor:grabbing;scroll-snap-type:none;user-select:none}
.drag.grabbing *{pointer-events:none}

/* cta shine */
.cta-shine{background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.22) 50%,transparent 65%);transform:translateX(-100%);animation:shine 4.5s ease-in-out infinite}
@keyframes shine{to{transform:translateX(100%)}}

/* whatsapp pulse */
.wa::after{content:"";position:absolute;inset:0;border-radius:9999px;border:2px solid #25D366;animation:ping 2.2s ease-out infinite}
@keyframes ping{from{transform:scale(1);opacity:.7}to{transform:scale(1.6);opacity:0}}

/* accessibility */
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
  .pre{display:none}
  .hw-in{transform:none}.hero-fade{opacity:1}
}
`;