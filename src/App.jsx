import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// ================== DATA ==================
const sections = [
  {
    id: "pertama",
    title: "PERTAMA",
    img: "/img/kedua.jpg",
    text: "Yolanda Ulandari is more than just the woman I love she is my safe place, my greatest supporter, and the most beautiful part of my everyday life. She has a way of making the world feel lighter, just by holding my hand or smiling at me. Her kindness is not just something she shows to others, but something she lives by, and it inspires me to be a better version of myself every day.",
  },
  {
    id: "kedua",
    title: "KEDUA",
    img: "/img/ketiga.jpg",
    text: "What I admire most about her is not only her intelligence and strength, but also the softness of her heart. She listens when I need to be heard, she comforts me when I feel lost, and she celebrates with me in every little victory. Being with her has taught me that love is not just about big moments, but about the small, quiet ones like laughter in the middle of the night, or the way she says my name when she wants to remind me that everything will be okay.",
  },
  {
    id: "ketiga",
    title: "KETIGA",
    img: "/img/keempat.jpg",
    text: "Yolanda is my greatest blessing. She is the person who makes ordinary days feel extraordinary, and the one who makes me believe in love in its truest form. To love her, and to be loved by her, is the most beautiful journey I could ever ask for",
  },
  {
    id: "terakhir",
    title: "DAN TERAKHIR",
    img: "/img/terakhir.jpg",
    text: "I am deeply grateful for her kindness, her patience, and the way she always understands me even in silence. Her presence gives me strength, her smile lifts my spirit, and her love makes my world complete. With her, even the simplest moments feel special and meaningful.",
  },
];

const socialLinks = [
  { name: "Instagram", url: "https://www.instagram.com/yolndln/#" }
];

// ================== COMPONENTS ==================
function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Kembali ke atas"
      className="fixed bottom-6 right-6 w-11 h-11 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-xl hover:scale-110 transition-transform"
    >
      ↑
    </button>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-lg bg-white/30 border-b border-white/40 shadow-sm">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <a
          href="#home"
          className="font-extrabold tracking-tight text-lg bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent"
        >
          Yolanda Ulandari
        </a>
        <div className="hidden sm:flex gap-5 text-sm font-medium">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="hover:text-rose-500 transition-colors"
            >
              {s.title}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="max-w-6xl mx-auto px-4 pt-14 md:pt-20">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="grid md:grid-cols-2 gap-10 items-center"
      >
        <div>
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-neutral-900 leading-tight">
            MA GIRLFRIEND
          </h1>
          <p className="text-2xl text-rose-500 mt-2 font-semibold">luv u beb♡</p>
          <p className="mt-4 text-neutral-600 leading-relaxed max-w-lg">
            meet my adorable and lovable girlfriend, but she's easily sulky :((
          </p>

          {/* CTA */}
          <div className="mt-6 flex flex-wrap gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg hover:scale-105 transition-transform"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
       <motion.img
          src="/img/pertama.jpg"
          alt="Yolanda"
          className="w-full aspect-[3/3] rounded-3xl shadow-xl object-cover"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
      </motion.div>
    </section>
  );
}

function Section({ id, title, img, text, reverse }) {
  return (
    <motion.article
      id={id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="grid md:grid-cols-2 gap-8 items-center"
    >
      <div className={reverse ? "md:order-2" : ""}>
        <img
          src={img}
          alt={title}
          className="w-full rounded-3xl shadow-xl object-cover hover:scale-[1.02] transition-transform"
        />
      </div>
      <div className="bg-white/50 backdrop-blur-md border border-white/40 rounded-3xl p-7 md:p-10 shadow-lg">
        <h2 className="text-3xl font-extrabold bg-gradient-to-r from-rose-500 to-pink-600 bg-clip-text text-transparent">
          {title}
        </h2>
        <p className="mt-3 text-neutral-700 leading-relaxed">{text}</p>
      </div>
    </motion.article>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/60 bg-white/30 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 py-8 text-center text-sm text-neutral-600">
        Made with ♡ for Yolanda — {new Date().getFullYear()}
      </div>
    </footer>
  );
}

// ================== APP ==================
export default function App() {
  return (
    <div className="bg-gradient-to-b from-rose-50 via-pink-50 to-purple-50 text-neutral-800 font-['Plus_Jakarta_Sans']">
      <Navbar />
      <Hero />
      <section className="max-w-6xl mx-auto px-4 py-14 md:py-20 space-y-16">
        {sections.map((s, i) => (
          <Section key={s.id} {...s} reverse={i % 2 === 1} />
        ))}
      </section>
      <Footer />
      <BackToTop />
    </div>
  );
}
