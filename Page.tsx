"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [activeSection, setActiveSection] = useState("home");
  const [theme, setTheme] = useState("dark");

  // Welcome Greeting & Music States
  const defaultPlaylist = [
    {
      id: "lanterns",
      title: "Lanterns",
      artist: "Luonvuituoi Remix · EDM Chill",
      src: "Lanterns (Luonvuituoi Remix).mp3",
      fallbackSrc: "lantern.mp3",
    },
    {
      id: "tinh-ve",
      title: "Tinh Vệ",
      artist: "Douyin 2025 · Viral Hit",
      src: "Tinh Vệ (Douyin 2025).mp3",
      fallbackSrc: "bgm.mp3",
    },
  ];

  const [playlist, setPlaylist] = useState(defaultPlaylist);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [showPlaylistDrawer, setShowPlaylistDrawer] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [welcomeFading, setWelcomeFading] = useState(false);
  const [welcomeProgress, setWelcomeProgress] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isMusicMuted, setIsMusicMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const currentTrack = playlist[currentTrackIndex] || playlist[0];

  const navItems = [
    { id: "home", label: "Trang chủ" },
    { id: "about", label: "Về tôi" },
    { id: "skills", label: "Kỹ năng" },
    { id: "projects", label: "Dự án" },
    { id: "education", label: "Học vấn & Tư duy" },
    { id: "contact", label: "Liên hệ" },
  ];

  const playMusic = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.38;
      audioRef.current.play().then(() => {
        setIsMusicPlaying(true);
      }).catch((err) => {
        console.log("Autoplay was prevented:", err);
      });
    }
  };

  const pauseMusic = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsMusicPlaying(false);
    }
  };

  const switchTrack = (index: number, autoPlay: boolean = true) => {
    const idx = (index + playlist.length) % playlist.length;
    setCurrentTrackIndex(idx);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = playlist[idx].src;
      audioRef.current.load();
      if (autoPlay) {
        audioRef.current.volume = 0.38;
        audioRef.current.play().then(() => {
          setIsMusicPlaying(true);
        }).catch(() => {
          if (playlist[idx].fallbackSrc && audioRef.current) {
            audioRef.current.src = playlist[idx].fallbackSrc;
            audioRef.current.load();
            audioRef.current.play().then(() => setIsMusicPlaying(true)).catch(() => {});
          }
        });
      }
    }
  };

  const nextTrack = () => switchTrack(currentTrackIndex + 1, true);
  const prevTrack = () => switchTrack(currentTrackIndex - 1, true);

  const handleCustomFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const fileName = file.name.replace(/\.[^/.]+$/, "");
    const newTrack = {
      id: "custom-" + Date.now(),
      title: fileName,
      artist: "Tải từ máy tính cá nhân",
      src: url,
    };
    setPlaylist((prev) => [newTrack, ...prev]);
    setCurrentTrackIndex(0);
    if (audioRef.current) {
      audioRef.current.src = url;
      audioRef.current.load();
      audioRef.current.play().then(() => setIsMusicPlaying(true)).catch(() => {});
    }
  };

  const toggleMusic = () => {
    if (isMusicPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !audioRef.current.muted;
      setIsMusicMuted(audioRef.current.muted);
    }
  };

  const dismissWelcomeScreen = () => {
    if (welcomeFading) return;
    setWelcomeFading(true);
    playMusic();
    setTimeout(() => {
      setShowWelcome(false);
    }, 750);
  };

  const applyThemeDom = (nextTheme: string) => {
    setTheme(nextTheme);
    if (nextTheme === "light") {
      document.body.classList.add("light");
      document.documentElement.classList.add("light");
      localStorage.setItem("portfolio_theme", "light");
    } else {
      document.body.classList.remove("light");
      document.documentElement.classList.remove("light");
      localStorage.setItem("portfolio_theme", "dark");
    }
  };

  const toggleTheme = (e?: React.MouseEvent<HTMLButtonElement>) => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const docAny = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (typeof docAny.startViewTransition === "function" && !prefersReducedMotion) {
      let x = window.innerWidth - 120;
      let y = 40;
      if (e && e.clientX > 0) {
        x = e.clientX;
        y = e.clientY;
      } else if (e?.currentTarget) {
        const rect = e.currentTarget.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      }
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = docAny.startViewTransition(() => {
        applyThemeDom(nextTheme);
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 580,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        })
        .catch(() => {});
      return;
    }

    document.documentElement.classList.add("theme-transitioning");
    applyThemeDom(nextTheme);
    setTimeout(() => {
      document.documentElement.classList.remove("theme-transitioning");
    }, 550);
  };

  useEffect(() => {
    const saved = localStorage.getItem("portfolio_theme");
    if (saved === "light") {
      setTheme("light");
      document.body.classList.add("light");
      document.documentElement.classList.add("light");
    }

    // Welcome Screen progress bar and auto dismiss after 4.5s
    const progressTimer = setTimeout(() => {
      setWelcomeProgress(100);
    }, 100);

    const autoDismissTimer = setTimeout(() => {
      dismissWelcomeScreen();
    }, 4500);

    const onKeyDismiss = () => {
      dismissWelcomeScreen();
    };
    window.addEventListener("keydown", onKeyDismiss, { once: true });

    // Scrollspy handler
    const sectionIds = ["home", "about", "skills", "projects", "education", "contact"];
    const onScroll = () => {
      setScrolled(window.scrollY > 50);

      const scrollPos = window.scrollY + 160;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 70) {
        setActiveSection("contact");
        return;
      }

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && scrollPos >= el.offsetTop) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Click anywhere fallback to start Lantern song if blocked
    const firstClickPlay = () => {
      if (audioRef.current && audioRef.current.paused && !isMusicPlaying) {
        playMusic();
      }
      document.removeEventListener("click", firstClickPlay);
    };
    document.addEventListener("click", firstClickPlay, { once: true });

    return () => {
      clearTimeout(progressTimer);
      clearTimeout(autoDismissTimer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", firstClickPlay);
    };
  }, []);

  // IntersectionObserver for Scroll Reveal Transitions
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal-on-scroll");
    if (!revealElements.length) return;

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
      );
      revealElements.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    } else {
      revealElements.forEach((el) => el.classList.add("is-revealed"));
    }
  }, [showWelcome, selectedFilter]);

  return (
    <main className="min-h-screen bg-[#060e1a] text-slate-50 antialiased selection:bg-sky-500 selection:text-slate-950">
      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          background-color: #061224;
          color: #f8fafc;
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        /* Video-Harmonized Dark Mode Backgrounds */
        body:not(.light) #home {
          background: linear-gradient(180deg, #061428 0%, #071931 70%, #061224 100%);
        }

        body:not(.light) #about {
          background: radial-gradient(circle at 14% 22%, rgba(14, 165, 233, 0.2), transparent 46%),
                      radial-gradient(circle at 86% 78%, rgba(16, 185, 129, 0.16), transparent 48%),
                      linear-gradient(135deg, #061224 0%, #091e38 52%, #07232c 100%) !important;
        }

        body:not(.light) #skills {
          background: radial-gradient(circle at 18% 16%, rgba(250, 204, 21, 0.15), transparent 45%),
                      radial-gradient(circle at 84% 84%, rgba(14, 165, 233, 0.2), transparent 48%),
                      linear-gradient(135deg, #151a2a 0%, #0c1d36 50%, #071f39 100%) !important;
        }

        body:not(.light) #projects {
          background: radial-gradient(circle at 84% 18%, rgba(56, 189, 248, 0.18), transparent 46%),
                      radial-gradient(circle at 16% 82%, rgba(52, 211, 153, 0.16), transparent 48%),
                      linear-gradient(135deg, #061428 0%, #0a213d 48%, #07272e 100%) !important;
        }

        body:not(.light) #education {
          background: radial-gradient(circle at 20% 24%, rgba(245, 158, 11, 0.16), transparent 46%),
                      radial-gradient(circle at 82% 76%, rgba(14, 165, 233, 0.2), transparent 48%),
                      linear-gradient(135deg, #181b2a 0%, #0e2038 48%, #08253e 100%) !important;
        }

        body:not(.light) #contact {
          background: radial-gradient(circle at 50% 15%, rgba(14, 165, 233, 0.2), transparent 50%),
                      radial-gradient(circle at 82% 85%, rgba(16, 185, 129, 0.17), transparent 46%),
                      linear-gradient(135deg, #07162b 0%, #0a233c 50%, #06272f 100%) !important;
        }

        body:not(.light) footer {
          background: linear-gradient(180deg, #07162b 0%, #040c18 100%) !important;
          border-top-color: rgba(56, 189, 248, 0.2) !important;
        }

        /* Silky View Transitions Circular Ripple for Theme Switch */
        ::view-transition-old(root),
        ::view-transition-new(root) {
          animation: none;
          mix-blend-mode: normal;
        }

        ::view-transition-old(root) {
          z-index: 1;
        }

        ::view-transition-new(root) {
          z-index: 9999;
        }

        html.theme-transitioning,
        html.theme-transitioning body,
        html.theme-transitioning nav,
        html.theme-transitioning header,
        html.theme-transitioning section,
        html.theme-transitioning footer,
        html.theme-transitioning video,
        html.theme-transitioning .glass-card,
        html.theme-transitioning .hero-ambient-overlay,
        html.theme-transitioning #musicPlayerWidget {
          transition: background-color 0.5s cubic-bezier(0.22, 1, 0.36, 1),
                      color 0.45s cubic-bezier(0.22, 1, 0.36, 1),
                      border-color 0.45s cubic-bezier(0.22, 1, 0.36, 1),
                      box-shadow 0.45s cubic-bezier(0.22, 1, 0.36, 1),
                      opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1),
                      filter 0.5s cubic-bezier(0.22, 1, 0.36, 1) !important;
        }

        .glass-card {
          background: rgba(8, 22, 42, 0.66);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(56, 189, 248, 0.16);
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .glass-card:hover {
          border-color: rgba(56, 189, 248, 0.32);
          box-shadow: 0 12px 35px -10px rgba(14, 165, 233, 0.25);
        }

        .text-gradient {
          position: relative;
          display: inline-block;
          background: linear-gradient(to right, #38bdf8 0%, #4ade80 50%, #facc15 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .text-gradient::after {
          content: attr(data-text);
          position: absolute;
          left: 0;
          top: 0;
          z-index: -1;
          -webkit-text-fill-color: initial;
          text-shadow: 0 0 16px rgba(0, 0, 0, 0.95), 0 0 35px rgba(14, 165, 233, 0.4);
        }

        .hide-scroll::-webkit-scrollbar {
          display: none;
        }

        .hide-scroll {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        /* Active Nav Link Glow Effect (Scrollspy) */
        .nav-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.4rem 0.9rem;
          border-radius: 9999px;
          font-size: 0.8125rem;
          font-weight: 500;
          color: #94a3b8;
          border: 1px solid transparent;
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          text-decoration: none;
          white-space: nowrap;
        }

        .nav-link:hover {
          color: #ffffff;
          background: rgba(255, 255, 255, 0.06);
        }

        .nav-link.active {
          color: #38bdf8;
          font-weight: 600;
          background: rgba(14, 165, 233, 0.16);
          border-color: rgba(56, 189, 248, 0.45);
          box-shadow: 0 0 16px rgba(14, 165, 233, 0.35);
        }

        .nav-link .nav-dot {
          display: inline-block;
          width: 5px;
          height: 5px;
          border-radius: 9999px;
          background-color: #38bdf8;
          box-shadow: 0 0 8px #38bdf8;
          opacity: 0;
          transform: scale(0);
          transition: all 0.25s ease;
        }

        .nav-link.active .nav-dot {
          opacity: 1;
          transform: scale(1);
        }

        /* Mobile Nav Link */
        .mobile-nav-link {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 1rem;
          border-radius: 0.75rem;
          font-size: 0.875rem;
          font-weight: 500;
          color: #94a3b8;
          border: 1px solid transparent;
          transition: all 0.25s ease;
        }

        .mobile-nav-link:hover {
          color: #ffffff;
          background: rgba(255, 255, 255, 0.05);
        }

        .mobile-nav-link.active {
          color: #38bdf8;
          font-weight: 600;
          background: rgba(14, 165, 233, 0.16);
          border-color: rgba(56, 189, 248, 0.35);
          box-shadow: 0 0 14px rgba(14, 165, 233, 0.25);
        }

        .mobile-nav-link .mobile-dot {
          width: 6px;
          height: 6px;
          border-radius: 9999px;
          background-color: #38bdf8;
          box-shadow: 0 0 8px #38bdf8;
          opacity: 0;
          transform: scale(0);
          transition: all 0.25s ease;
        }

        .mobile-nav-link.active .mobile-dot {
          opacity: 1;
          transform: scale(1);
        }

        /* ========================================================================
           SCROLL REVEAL TRANSITIONS (Hiệu ứng chuyển động mượt khi cuộn)
           ======================================================================== */
        .reveal-on-scroll {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
          will-change: opacity, transform;
        }

        .reveal-on-scroll.is-revealed {
          opacity: 1;
          transform: translateY(0);
        }

        .stagger-1 { transition-delay: 0.08s; }
        .stagger-2 { transition-delay: 0.16s; }
        .stagger-3 { transition-delay: 0.24s; }
        .stagger-4 { transition-delay: 0.32s; }
        .stagger-5 { transition-delay: 0.4s; }

        /* Equalizer Wave Keyframes for Music Player */
        @keyframes musicEq {
          0%, 100% { height: 3px; }
          50% { height: 14px; }
        }

        /* ========================================================================
           ANTI-GLARE & HIGH-CONTRAST LIGHT MODE THEME OVERRIDES
           (Chữ đậm rõ, sắc nét, tương phản cao chuẩn WCAG AAA, không chói mắt)
           ======================================================================== */
        body.light {
          background-color: #f1f5f9;
          color: #020617;
          font-weight: 500;
          -webkit-font-smoothing: auto;
        }

        body.light .text-white {
          color: #020617 !important;
        }

        body.light .text-slate-200 {
          color: #0f172a !important;
          font-weight: 500;
        }

        body.light .text-slate-300 {
          color: #0f172a !important;
          font-weight: 500;
        }

        body.light .text-slate-400 {
          color: #1e293b !important;
          font-weight: 500;
        }

        body.light .text-slate-500 {
          color: #334155 !important;
          font-weight: 500;
        }

        body.light p,
        body.light li,
        body.light a,
        body.light button {
          font-weight: 500;
        }

        body.light .font-semibold {
          font-weight: 600 !important;
        }

        body.light .font-bold {
          font-weight: 700 !important;
        }

        body.light .font-extrabold {
          font-weight: 800 !important;
        }

        /* Deep, bold accent ink colors */
        body.light .text-sky-200,
        body.light .text-sky-200\/80,
        body.light .text-sky-300,
        body.light .text-sky-300\/70,
        body.light .text-sky-300\/80,
        body.light .text-sky-400 {
          color: #075985 !important;
          font-weight: 600;
        }

        body.light .text-amber-200,
        body.light .text-amber-300,
        body.light .text-amber-300\/70,
        body.light .text-amber-400 {
          color: #78350f !important;
          font-weight: 600;
        }

        body.light .text-emerald-300,
        body.light .text-emerald-300\/70,
        body.light .text-emerald-400 {
          color: #065f46 !important;
          font-weight: 600;
        }

        body.light .text-blue-300,
        body.light .text-blue-400 {
          color: #1e40af !important;
          font-weight: 600;
        }

        body.light .text-pink-300,
        body.light .text-pink-400 {
          color: #9d174d !important;
          font-weight: 600;
        }

        body.light .text-cyan-300,
        body.light .text-cyan-400 {
          color: #155e75 !important;
          font-weight: 600;
        }

        /* Hero text crisp & readable over clear anime video in Light Mode */
        body.light #home h1 {
          color: #020617 !important;
          filter: drop-shadow(0 2px 10px rgba(255, 255, 255, 0.95)) !important;
          text-shadow: 0 2px 14px rgba(255, 255, 255, 0.98), 0 0 26px rgba(255, 255, 255, 0.9) !important;
        }

        body.light #home p {
          color: #0f172a !important;
          font-weight: 600 !important;
          text-shadow: 0 1px 10px rgba(255, 255, 255, 0.98), 0 0 18px rgba(255, 255, 255, 0.92) !important;
        }

        body.light #home .max-w-3xl {
          background: rgba(255, 255, 255, 0.72) !important;
          backdrop-filter: blur(10px) !important;
          -webkit-backdrop-filter: blur(10px) !important;
          border: 1px solid rgba(255, 255, 255, 0.7) !important;
          border-radius: 1rem !important;
          padding: 0.9rem 1.4rem !important;
          box-shadow: 0 8px 25px rgba(15, 23, 42, 0.08) !important;
        }

        body.light .text-gradient {
          background: linear-gradient(to right, #0369a1 0%, #047857 50%, #92400e 100%) !important;
          -webkit-background-clip: text !important;
          -webkit-text-fill-color: transparent !important;
          background-clip: text !important;
          text-shadow: none !important;
          filter: drop-shadow(0 2px 8px rgba(255, 255, 255, 0.95)) !important;
        }

        body.light .text-gradient::after {
          display: none !important;
        }

        /* Vivid Pastel Daylight Section Backgrounds (Harmonized with Anime Sky/Sun/Foliage Video) */
        body.light {
          background: #e0f2fe !important;
        }

        body.light #home {
          background: linear-gradient(180deg, #bae6fd 0%, #e0f2fe 70%, #dbeafe 100%) !important;
        }

        body.light #about {
          background: linear-gradient(135deg, #e0f2fe 0%, #f0f9ff 48%, #dcfce7 100%) !important;
        }

        body.light #skills {
          background: linear-gradient(135deg, #fef3c7 0%, #fffbeb 42%, #dbeafe 100%) !important;
        }

        body.light #projects {
          background: linear-gradient(135deg, #dbeafe 0%, #f0f9ff 50%, #d1fae5 100%) !important;
        }

        body.light #education {
          background: linear-gradient(135deg, #ffedd5 0%, #fef9c3 46%, #e0f2fe 100%) !important;
        }

        body.light #contact {
          background: linear-gradient(135deg, #e0f2fe 0%, #ecfeff 48%, #dcfce7 100%) !important;
        }

        body.light footer {
          background: linear-gradient(180deg, #cfe8fb 0%, #dbeafe 100%) !important;
          border-top-color: #93c5fd !important;
        }

        /* Clear, Vivid Anime Video in Light Mode */
        body.light video {
          opacity: 0.94 !important;
          filter: brightness(1.04) contrast(1.06) saturate(1.12) !important;
        }

        body.light .hero-ambient-overlay {
          background: radial-gradient(circle at 80% 20%, rgba(250, 204, 21, 0.12), transparent 45%),
                      radial-gradient(circle at 20% 25%, rgba(14, 165, 233, 0.1), transparent 50%),
                      linear-gradient(180deg, rgba(224, 242, 254, 0.08) 0%, rgba(224, 242, 254, 0.18) 58%, rgba(224, 242, 254, 0.78) 86%, #e0f2fe 100%) !important;
        }

        body.light #home .grayscale {
          background: rgba(255, 255, 255, 0.78) !important;
          backdrop-filter: blur(12px) !important;
          border: 1px solid rgba(255, 255, 255, 0.8) !important;
          border-radius: 9999px !important;
          padding: 0.75rem 1.75rem !important;
          opacity: 1 !important;
          filter: none !important;
          box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08) !important;
        }

        /* Crisp Frosted White Glass Cards */
        body.light .glass-card {
          background: rgba(255, 255, 255, 0.88) !important;
          backdrop-filter: blur(12px) !important;
          border-color: rgba(148, 163, 184, 0.45) !important;
          box-shadow: 0 6px 24px -4px rgba(15, 23, 42, 0.07) !important;
        }

        body.light .glass-card:hover {
          border-color: rgba(2, 132, 199, 0.55) !important;
          box-shadow: 0 12px 28px -4px rgba(2, 132, 199, 0.14) !important;
        }

        body.light .bg-\[\#0a182e\]\/80,
        body.light .bg-\[\#0a182e\] {
          background-color: #ffffff !important;
        }

        body.light .bg-\[\#0b1b30\],
        body.light .bg-\[\#0b1b30\]\/80,
        body.light .bg-\[\#0b1b30\]\/90 {
          background-color: #f1f5f9 !important;
          border-color: rgba(148, 163, 184, 0.4) !important;
          color: #1e293b !important;
        }

        body.light .bg-\[\#09172c\] {
          background-color: #ffffff !important;
        }

        body.light .bg-slate-800 {
          background-color: #e2e8f0 !important;
          color: #0f172a !important;
        }

        body.light .border-sky-950\/60,
        body.light .border-sky-950\/70,
        body.light .border-sky-950\/80,
        body.light .border-sky-900\/50,
        body.light .border-sky-900\/40,
        body.light .border-sky-900\/30 {
          border-color: #cbd5e1 !important;
        }

        body.light .bg-white\/5 {
          background-color: #e2e8f0 !important;
          border-color: #cbd5e1 !important;
          color: #0f172a !important;
        }

        body.light .bg-white\/10 {
          background-color: #cbd5e1 !important;
          color: #0f172a !important;
        }

        body.light .border-white\/10 {
          border-color: #cbd5e1 !important;
        }

        /* Light Mode Floating Navbar */
        body.light .bg-\[\#081426\]\/75 {
          background-color: rgba(255, 255, 255, 0.92) !important;
          border-color: rgba(148, 163, 184, 0.45) !important;
          box-shadow: 0 4px 15px rgba(15, 23, 42, 0.06) !important;
        }

        body.light .nav-link {
          color: #334155;
          font-weight: 600;
        }

        body.light .nav-link:hover {
          color: #0f172a;
          background: rgba(15, 23, 42, 0.06);
        }

        body.light .nav-link.active {
          color: #0369a1;
          background: rgba(2, 132, 199, 0.14);
          border-color: rgba(2, 132, 199, 0.45);
          box-shadow: 0 0 12px rgba(2, 132, 199, 0.16);
        }

        /* Light Mode Music Player Widget & Drawer */
        body.light #musicPlayerWidget,
        body.light #musicPlaylistDrawer {
          background-color: rgba(255, 255, 255, 0.96) !important;
          border-color: rgba(148, 163, 184, 0.5) !important;
          box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.12) !important;
        }

        body.light #musicPlayerWidget button,
        body.light #musicPlayerWidget span,
        body.light #musicPlaylistDrawer .text-white {
          color: #0f172a !important;
        }

        body.light #musicPlaylistDrawer .border-white\/10 {
          border-color: rgba(203, 213, 225, 0.8) !important;
        }

        body.light .playlist-item {
          color: #334155 !important;
        }

        body.light .playlist-item:hover {
          background: rgba(14, 165, 233, 0.08) !important;
        }

        body.light .playlist-item.active {
          background: rgba(14, 165, 233, 0.15) !important;
          color: #0284c7 !important;
          font-weight: 700;
        }

        /* Airplane Intro Flyby Animation */
        @keyframes airplaneFlyAcross {
          0% {
            transform: translate3d(-25vw, 60vh, 0) rotate(-28deg) scale(0.6);
            opacity: 0;
          }
          12% {
            opacity: 1;
          }
          88% {
            opacity: 1;
          }
          100% {
            transform: translate3d(120vw, -30vh, 0) rotate(-28deg) scale(1.15);
            opacity: 0;
          }
        }

        .airplane-flyby {
          position: absolute;
          top: 0;
          left: 0;
          width: 240px;
          pointer-events: none;
          z-index: 15;
          animation: airplaneFlyAcross 7.5s cubic-bezier(0.2, 0.9, 0.4, 1) infinite;
          will-change: transform, opacity;
        }

        @keyframes jetCenterHover {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-14px) rotate(1.2deg);
          }
        }

        @keyframes thrusterFlicker {
          0%, 100% {
            transform: scaleY(1);
            opacity: 0.85;
          }
          50% {
            transform: scaleY(1.3);
            opacity: 1;
            filter: drop-shadow(0 0 16px rgba(56, 189, 248, 0.9));
          }
        }

        @keyframes cloudDriftSlow {
          0% { transform: translateX(-20%); }
          100% { transform: translateX(20%); }
        }

        .jet-hover-anim {
          animation: jetCenterHover 3.6s ease-in-out infinite;
        }

        .thruster-glow {
          transform-origin: top center;
          animation: thrusterFlicker 0.4s ease-in-out infinite alternate;
        }
      `}</style>

      {/* ========================================================================
          WELCOME GREETING SPLASH SCREEN (Hiệu ứng máy bay & Chào đón cực đại)
          ======================================================================== */}
      {showWelcome && (
        <div
          onClick={dismissWelcomeScreen}
          className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050b14] text-center px-6 transition-all duration-700 ease-out select-none cursor-pointer overflow-hidden ${
            welcomeFading ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
          }`}
        >
          {/* Starry & Nebula Sky Background Layers */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(14,165,233,0.22),transparent_70%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(250,204,21,0.08),transparent_40%)] pointer-events-none" />

          {/* Atmospheric Drifting Clouds */}
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
              background:
                "radial-gradient(circle at 30% 40%, rgba(255,255,255,0.4) 0%, transparent 40%), radial-gradient(circle at 75% 65%, rgba(56,189,248,0.35) 0%, transparent 45%)",
              animation: "cloudDriftSlow 18s ease-in-out infinite alternate",
            }}
          />

          {/* FLYING AIRPLANE SOARING ACROSS THE SKY (Máy bay bay qua màn hình) */}
          <div className="airplane-flyby">
            <svg viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto filter drop-shadow-[0_0_20px_rgba(56,189,248,0.7)]">
              <defs>
                <linearGradient id="flyContrailReact" x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="rgba(56,189,248,0)" />
                  <stop offset="60%" stopColor="rgba(56,189,248,0.5)" />
                  <stop offset="90%" stopColor="rgba(250,204,21,0.85)" />
                  <stop offset="100%" stopColor="#ffffff" />
                </linearGradient>
              </defs>
              <path d="M 0 54 L 180 54" stroke="url(#flyContrailReact)" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
              <path d="M 10 66 L 180 66" stroke="url(#flyContrailReact)" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
              <g transform="translate(160, 30)">
                <path d="M 70 30 L 20 5 M 70 30 L 20 55" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M 30 10 L 80 30 L 30 50 L 38 30 Z" fill="#0e7490" stroke="#38bdf8" strokeWidth="2" />
                <path d="M 10 30 L 105 30" stroke="#bae6fd" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M 100 30 L 75 25 L 35 27 L 15 30 L 35 33 L 75 35 Z" fill="#38bdf8" />
                <path d="M 100 30 L 115 30" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
                <path d="M 22 18 L 10 12 L 20 30 L 10 48 L 22 42 Z" fill="#0284c7" stroke="#38bdf8" strokeWidth="1.5" />
                <circle cx="20" cy="5" r="3" fill="#f43f5e" className="animate-ping" />
                <circle cx="20" cy="55" r="3" fill="#10b981" className="animate-ping" />
                <ellipse cx="12" cy="30" rx="9" ry="3.5" fill="#f59e0b" className="thruster-glow" />
                <ellipse cx="10" cy="30" rx="5" ry="2" fill="#ffffff" />
              </g>
            </svg>
          </div>

          {/* MAIN GREETING CARD (To, hoành tráng & không có tên) */}
          <div className="relative z-10 flex flex-col items-center max-w-2xl w-full mx-auto py-6">
            {/* Centerpiece Jet Aircraft Emblem */}
            <div className="relative mb-5 flex items-center justify-center jet-hover-anim">
              <div className="absolute -inset-8 rounded-full bg-gradient-to-r from-sky-500/30 via-teal-400/25 to-amber-400/30 blur-2xl animate-pulse" />
              <div className="absolute h-36 w-36 sm:h-44 sm:w-44 rounded-full border border-sky-400/25 border-dashed animate-[spin_24s_linear_infinite] pointer-events-none" />
              <div className="absolute h-48 w-48 sm:h-56 sm:w-56 rounded-full border border-teal-400/15 pointer-events-none" />

              <div className="relative flex h-28 w-28 sm:h-36 sm:w-36 items-center justify-center rounded-3xl border border-sky-400/40 bg-[#071324]/90 shadow-[0_0_35px_rgba(14,165,233,0.35)] backdrop-blur-2xl">
                <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-20 h-20 sm:w-24 sm:h-24">
                  <defs>
                    <linearGradient id="planeBodyReact" x1="50%" y1="0%" x2="50%" y2="100%">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="35%" stopColor="#38bdf8" />
                      <stop offset="80%" stopColor="#0284c7" />
                      <stop offset="100%" stopColor="#0369a1" />
                    </linearGradient>
                    <linearGradient id="thrusterReact" x1="50%" y1="0%" x2="50%" y2="100%">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="30%" stopColor="#38bdf8" />
                      <stop offset="70%" stopColor="#f59e0b" />
                      <stop offset="100%" stopColor="rgba(245,158,11,0)" />
                    </linearGradient>
                  </defs>
                  <path d="M 61 108 L 65 132 L 69 108 Z" fill="url(#thrusterReact)" className="thruster-glow" />
                  <path d="M 71 108 L 75 132 L 79 108 Z" fill="url(#thrusterReact)" className="thruster-glow" />
                  <path d="M 70 38 L 122 84 L 108 90 L 76 74 L 70 74 L 64 74 L 32 90 L 18 84 Z" fill="url(#planeBodyReact)" stroke="#7dd3fc" strokeWidth="1.2" />
                  <circle cx="18" cy="84" r="2.5" fill="#f43f5e" />
                  <circle cx="122" cy="84" r="2.5" fill="#10b981" />
                  <path d="M 70 35 L 88 50 L 70 48 L 52 50 Z" fill="#0284c7" opacity="0.9" />
                  <path d="M 70 12 L 77 38 L 76 106 L 70 110 L 64 106 L 63 38 Z" fill="url(#planeBodyReact)" stroke="#e0f2fe" strokeWidth="1" />
                  <ellipse cx="70" cy="38" rx="3.5" ry="12" fill="#0369a1" stroke="#38bdf8" strokeWidth="1" />
                  <ellipse cx="70" cy="36" rx="2" ry="7" fill="#38bdf8" opacity="0.8" />
                  <path d="M 62 86 L 56 106 L 64 104 Z" fill="#0369a1" />
                  <path d="M 78 86 L 84 106 L 76 104 Z" fill="#0369a1" />
                </svg>
              </div>
            </div>

            {/* Flight Status Pill Badge */}
            <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-sky-400/40 bg-sky-500/15 px-5 py-2 text-xs sm:text-sm font-mono font-bold text-sky-300 shadow-[0_0_20px_rgba(56,189,248,0.25)]">
              <Icon icon="lucide:plane-takeoff" className="text-base text-amber-300 animate-pulse" />
              <span>FLIGHT 2026 &middot; SẴN SÀNG CẤT CÁNH</span>
            </div>

            {/* Grand Welcome Title (KHÔNG CÓ TÊN THEO YÊU CẦU CỦA USER) */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-teal-200 to-amber-200 tracking-tight leading-tight mb-4 drop-shadow-[0_4px_30px_rgba(56,189,248,0.45)]">
              Xin chào đến với profile website
            </h1>

            {/* Engaging Subtitle */}
            <p className="text-sm sm:text-base md:text-lg text-slate-300/90 font-medium max-w-xl mx-auto leading-relaxed mb-6">
              Khám phá không gian kỹ thuật số, các dự án thực chiến, giải pháp phần mềm và AI.
            </p>

            {/* Runway Loading Progress Bar */}
            <div className="w-64 sm:w-80 h-2 rounded-full bg-slate-800/90 overflow-hidden mb-6 border border-sky-500/30 shadow-[0_0_15px_rgba(14,165,233,0.3)] relative">
              <div
                className="h-full bg-gradient-to-r from-sky-400 via-teal-400 to-amber-300 rounded-full transition-all duration-1000 ease-out shadow-[0_0_12px_rgba(56,189,248,0.8)]"
                style={{ width: `${welcomeProgress}%` }}
              />
            </div>

            {/* Action Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                dismissWelcomeScreen();
              }}
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-sky-400 via-teal-400 to-amber-300 px-8 py-3.5 text-sm sm:text-base font-extrabold text-slate-950 shadow-[0_0_30px_rgba(56,189,248,0.4)] hover:shadow-[0_0_50px_rgba(56,189,248,0.7)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <Icon icon="lucide:plane" className="text-lg transition-transform group-hover:rotate-12 group-hover:scale-110" />
              <span>Khám phá ngay</span>
              <Icon icon="lucide:arrow-right" className="text-lg transition-transform group-hover:translate-x-1" />
            </button>

            <p className="mt-4 text-xs text-slate-400 font-mono">
              Nhấn vào màn hình hoặc phím bất kỳ để vào &middot; Kèm nhạc nền
            </p>
          </div>
        </div>
      )}

      {/* Background Audio Source with onEnded auto-loop */}
      <audio
        ref={audioRef}
        src={currentTrack.src}
        onEnded={nextTrack}
        preload="auto"
      />

      {/* ========================================================================
          FLOATING MUSIC PLAYER WIDGET & PLAYLIST DRAWER
          ======================================================================== */}
      {/* Playlist Popover Drawer */}
      {showPlaylistDrawer && (
        <div
          id="musicPlaylistDrawer"
          className="fixed bottom-20 left-6 z-40 w-72 sm:w-80 rounded-2xl border border-sky-400/30 bg-[#081322]/95 p-4 backdrop-blur-2xl shadow-2xl select-none"
        >
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Icon icon="lucide:disc-3" className="text-sky-400 text-base animate-spin" />
              <span className="text-xs font-bold uppercase tracking-wider text-white">Danh Sách Phát</span>
            </div>
            <button
              type="button"
              onClick={() => setShowPlaylistDrawer(false)}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
              title="Đóng danh sách"
            >
              <Icon icon="lucide:x" className="text-sm" />
            </button>
          </div>

          {/* Scrollable Track List */}
          <div className="space-y-1 max-h-52 overflow-y-auto pr-1">
            {playlist.map((track, idx) => {
              const isActive = idx === currentTrackIndex;
              return (
                <button
                  key={track.id || idx}
                  type="button"
                  onClick={() => switchTrack(idx, true)}
                  className={`playlist-item w-full flex items-center justify-between p-2 rounded-xl text-left transition-all text-xs cursor-pointer ${
                    isActive
                      ? "active bg-sky-500/20 text-sky-300 font-bold border border-sky-400/40 shadow-sm"
                      : "text-slate-300 hover:bg-white/5 border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0 pr-2">
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] ${
                        isActive ? "bg-sky-500 text-slate-950 font-bold" : "bg-slate-800 text-slate-400"
                      }`}
                    >
                      {isActive && isMusicPlaying ? "▶" : idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate font-semibold text-white">{track.title}</div>
                      <div className="truncate text-[10px] text-slate-400 font-mono">{track.artist || "Nhạc nền"}</div>
                    </div>
                  </div>
                  {isActive && <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Custom File Upload */}
          <div className="pt-3 mt-3 border-t border-white/10">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500/15 border border-sky-400/30 px-3 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-500/25 hover:border-sky-400/50 hover:text-white transition-all cursor-pointer"
            >
              <Icon icon="lucide:folder-audio" className="text-sm" />
              <span>Chọn bài hát từ máy (.mp3)...</span>
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleCustomFileUpload}
              accept="audio/*"
              className="hidden"
            />
            <p className="mt-1.5 text-[10px] text-center text-slate-400 font-mono">
              Đổi bài hát nhanh hoặc sửa trong js/data.js
            </p>
          </div>
        </div>
      )}

      {/* Floating Music Island Pill */}
      <div
        id="musicPlayerWidget"
        className="fixed bottom-6 left-6 z-40 flex items-center gap-1 sm:gap-1.5 rounded-full border border-sky-400/30 bg-[#081322]/90 px-3 py-2 backdrop-blur-xl shadow-2xl transition-all duration-300 hover:border-sky-400/60 hover:scale-105 select-none"
      >
        {/* Prev Track Button */}
        <button
          type="button"
          onClick={prevTrack}
          className="text-slate-400 hover:text-sky-300 transition-colors p-1.5 rounded-full hover:bg-white/10 cursor-pointer"
          title="Bài trước (Previous)"
        >
          <Icon icon="lucide:skip-back" className="text-sm" />
        </button>

        {/* Play/Pause Toggle with Disc & Song Info */}
        <button
          type="button"
          onClick={toggleMusic}
          className="flex items-center gap-2 text-xs text-white focus:outline-none cursor-pointer"
          title={isMusicPlaying ? "Tạm dừng" : "Phát nhạc"}
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-500/20 text-sky-400 transition-transform">
            <Icon
              icon="lucide:disc"
              className={`text-lg ${isMusicPlaying ? "animate-[spin_4s_linear_infinite]" : ""}`}
            />
          </div>
          <div className="flex flex-col text-left max-w-[110px] sm:max-w-[150px]">
            <span className="font-bold text-xs text-white truncate flex items-center gap-1">
              <span>{currentTrack.title}</span>
              {isMusicPlaying && (
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              )}
            </span>
            <span className="text-[10px] text-sky-300/80 truncate font-mono">
              {currentTrack.artist || "Nhạc nền Profile"}
            </span>
          </div>
          {/* Equalizer Visualizer Bars */}
          <div className="hidden sm:flex items-end gap-0.5 h-3.5 ml-1">
            <span
              className="w-0.5 bg-sky-400 rounded-full"
              style={{
                height: isMusicPlaying ? "12px" : "3px",
                animation: isMusicPlaying ? "musicEq 0.8s ease-in-out infinite" : "none",
              }}
            />
            <span
              className="w-0.5 bg-teal-400 rounded-full"
              style={{
                height: isMusicPlaying ? "14px" : "3px",
                animation: isMusicPlaying ? "musicEq 1.1s ease-in-out infinite 0.2s" : "none",
              }}
            />
            <span
              className="w-0.5 bg-amber-400 rounded-full"
              style={{
                height: isMusicPlaying ? "10px" : "3px",
                animation: isMusicPlaying ? "musicEq 0.7s ease-in-out infinite 0.4s" : "none",
              }}
            />
            <span
              className="w-0.5 bg-sky-300 rounded-full"
              style={{
                height: isMusicPlaying ? "13px" : "3px",
                animation: isMusicPlaying ? "musicEq 1.0s ease-in-out infinite 0.1s" : "none",
              }}
            />
          </div>
        </button>

        {/* Next Track Button */}
        <button
          type="button"
          onClick={nextTrack}
          className="text-slate-400 hover:text-sky-300 transition-colors p-1.5 rounded-full hover:bg-white/10 cursor-pointer"
          title="Bài tiếp theo (Next)"
        >
          <Icon icon="lucide:skip-forward" className="text-sm" />
        </button>

        {/* Playlist Drawer Toggle Button */}
        <button
          type="button"
          onClick={() => setShowPlaylistDrawer((prev) => !prev)}
          className="text-slate-400 hover:text-amber-300 transition-colors p-1.5 rounded-full hover:bg-white/10 relative cursor-pointer"
          title="Danh sách bài hát"
        >
          <Icon icon="lucide:list-music" className="text-base" />
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-sky-500 text-[8px] font-bold text-slate-950">
            {playlist.length}
          </span>
        </button>

        {/* Volume / Mute Button */}
        <button
          type="button"
          onClick={toggleMute}
          className="text-slate-400 hover:text-white transition-colors p-1.5 rounded-full hover:bg-white/10 cursor-pointer"
          title={isMusicMuted ? "Bật âm thanh" : "Tắt âm thanh"}
        >
          <Icon icon={isMusicMuted ? "lucide:volume-x" : "lucide:volume-2"} className="text-base" />
        </button>
      </div>


      {/* Navigation */}
      <nav
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? theme === "light"
              ? "bg-white/90 backdrop-blur-xl border-b border-slate-200 shadow-sm"
              : "bg-[#060e1a]/85 backdrop-blur-xl border-b border-sky-900/50"
            : theme === "light"
            ? "bg-white/40 backdrop-blur-xl"
            : "bg-[#060e1a]/40 backdrop-blur-xl"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <a href="#home" className="group flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 border border-sky-400/25 text-sky-400 transition-transform duration-500 group-hover:scale-105 shadow-[0_0_15px_rgba(14,165,233,0.2)]">
              <Icon icon="lucide:terminal" className="text-xl" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold uppercase tracking-widest text-white">
                MQ<span className="text-sky-400">.</span>
              </span>
              <span className="text-[10px] tracking-wider text-sky-300/70 font-mono -mt-1">
                Software Dev
              </span>
            </div>
          </a>

          {/* Desktop Nav Links (Floating Pill Island) */}
          <div className="hidden items-center gap-1 rounded-full border border-sky-400/20 bg-[#081426]/75 p-1 backdrop-blur-xl shadow-lg shadow-black/40 md:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? "active" : ""}`}
              >
                <span className="nav-dot" />
                <span>{item.label}</span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5 sm:gap-4">
            <a
              href="mailto:quyetnm.it@gmail.com"
              className="hidden text-xs font-medium text-slate-400 transition-colors hover:text-sky-300 xl:block font-mono"
            >
              quyetnm.it@gmail.com
            </a>

            {/* Light / Dark Mode Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sky-400/30 bg-sky-500/10 text-sky-300 transition-all duration-300 hover:border-sky-400 hover:bg-sky-400 hover:text-slate-950 hover:shadow-[0_0_20px_rgba(14,165,233,0.4)] hover:scale-105"
              title={theme === "light" ? "Chuyển sang chế độ Tối" : "Chuyển sang chế độ Sáng"}
            >
              <Icon icon={theme === "light" ? "lucide:moon" : "lucide:sun"} className="text-xl" />
            </button>

            <a
              href="CVNguyenManhQuyet.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-4 py-2 text-xs font-semibold text-amber-300 transition-all duration-300 hover:border-amber-400 hover:bg-amber-400 hover:text-slate-950"
            >
              <Icon icon="lucide:file-text" className="text-sm" />
              <span>CV PDF</span>
            </a>

            <a
              href="#contact"
              className="rounded-full border border-sky-400/30 bg-sky-500/10 px-5 py-2.5 text-sm font-medium text-sky-200 transition-all duration-300 hover:border-sky-400 hover:bg-sky-400 hover:text-slate-950 hover:shadow-[0_0_25px_rgba(14,165,233,0.5)]"
            >
              Let's Talk
            </a>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white md:hidden"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              <Icon icon={mobileOpen ? "lucide:x" : "lucide:menu"} className="text-xl" />
            </button>
          </div>
        </div>

        <div
          className={`md:hidden ${
            mobileOpen ? "block" : "hidden"
          } border-t border-sky-900/50 bg-[#060e1a]/95 backdrop-blur-xl`}
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-4 text-sm text-slate-300">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`mobile-nav-link ${activeSection === item.id ? "active" : ""}`}
                onClick={() => setMobileOpen(false)}
              >
                <span>{item.label}</span>
                <span className="mobile-dot" />
              </a>
            ))}

            <div className="mt-2 pt-3 border-t border-sky-900/40 flex items-center justify-between px-2">
              <span className="text-xs text-slate-400 font-mono">Chế độ giao diện</span>
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-semibold text-sky-300 hover:bg-sky-500/20 transition-all"
              >
                <Icon icon={theme === "light" ? "lucide:moon" : "lucide:sun"} className="text-sm" />
                <span>{theme === "light" ? "Chế độ Tối" : "Chế độ Sáng"}</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header
        id="home"
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden pt-24 pb-12"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 z-0 h-full w-full object-cover opacity-90 md:opacity-95 [mask-image:linear-gradient(to_bottom,rgba(0,0,0,1)_75%,rgba(0,0,0,0)_100%)] [webkit-mask-image:linear-gradient(to_bottom,rgba(0,0,0,1)_75%,rgba(0,0,0,0)_100%)] pointer-events-none"
        >
          <source src="video.mp4" type="video/mp4" />
          <source src="/video.mp4" type="video/mp4" />
        </video>

        <div className="hero-ambient-overlay absolute inset-0 z-10 bg-[radial-gradient(circle_at_80%_25%,rgba(250,204,21,0.16),transparent_42%),radial-gradient(circle_at_25%_25%,rgba(14,165,233,0.18),transparent_48%),linear-gradient(180deg,rgba(6,14,26,0.1)_0%,rgba(6,14,26,0.32)_45%,rgba(6,14,26,0.85)_82%,#060e1a_100%)] pointer-events-none" />
        <div className="absolute left-1/4 top-1/3 h-96 w-96 z-10 rounded-full bg-sky-500/15 blur-[140px] pointer-events-none" />
        <div className="absolute right-1/4 top-1/4 h-96 w-96 z-10 rounded-full bg-amber-400/15 blur-[130px] pointer-events-none" />

        <div className="relative z-20 mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
          <div className="mb-8 flex flex-col items-center gap-5">
            <div className="relative group">
              <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 to-amber-400 opacity-85 blur-md transition duration-500 group-hover:opacity-100 group-hover:blur-lg" />
              <img
                src="/avatar.jpg"
                alt="Nguyễn Mạnh Quyết"
                className="relative h-44 w-44 md:h-52 md:w-52 rounded-full object-cover border-4 border-[#060e1a] shadow-[0_0_50px_rgba(0,0,0,0.9)] transition-transform duration-500 group-hover:scale-105"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-[#060e1a]/85 px-5 py-2 text-xs md:text-sm font-semibold text-sky-300 backdrop-blur-md shadow-lg shadow-black/50">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-400" />
              </span>
              Thực tập sinh Lập trình Phần mềm · Backend / Full-stack / Python
            </div>
          </div>

          <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-white filter [filter:drop-shadow(0_0_25px_rgba(0,0,0,0.8))] md:text-6xl lg:text-7xl">
            NGUYỄN MẠNH QUYẾT <br />
            <span className="text-gradient" data-text="clean architecture.">
              clean architecture.
            </span>
          </h1>
          <p className="mb-10 max-w-3xl text-base font-light leading-relaxed text-slate-200 md:text-xl [text-shadow:0_0_12px_rgba(0,0,0,0.95)]">
            Sinh viên Công nghệ Thông tin — Kỹ thuật Phần mềm (Đại học Công nghệ Đông Á). Vận dụng Node.js, Java, Python, PHP và CSDL chuẩn 3NF vào các sản phẩm Web, Desktop và AI / Thị giác máy tính thực tế.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-sky-500 via-emerald-500 to-amber-400 px-8 py-4 text-base font-bold text-slate-950 shadow-[0_0_35px_-5px_rgba(14,165,233,0.5)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_45px_rgba(14,165,233,0.7)]"
            >
              Khám phá dự án
              <Icon
                icon="lucide:arrow-right"
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="CVNguyenManhQuyet.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-base font-semibold text-amber-300 border border-amber-400/35 transition-all duration-300 hover:bg-amber-400 hover:text-slate-950"
            >
              <Icon icon="lucide:file-down" className="text-lg" />
              <span>Xem CV (PDF)</span>
            </a>
            <a
              href="https://github.com/quyetbe"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-base font-medium text-white transition-all duration-300 hover:bg-white/10 hover:border-sky-400/40"
            >
              <Icon icon="lucide:github" className="text-lg" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        {/* Tech Badges Strip */}
        <div className="relative z-20 mt-16 flex w-full flex-col items-center px-4 pt-12">
          <p className="mb-6 text-xs font-semibold uppercase tracking-widest text-sky-200/80 drop-shadow-md">
            Nền tảng công nghệ &amp; Công cụ thực chiến
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-slate-300 opacity-85 grayscale transition-all duration-500 md:gap-10 hover:grayscale-0 hover:opacity-100">
            <span className="flex items-center gap-2 text-base font-bold transition-colors hover:text-sky-300">
              <Icon icon="logos:nodejs-icon" />
              Node.js / Express
            </span>
            <span className="flex items-center gap-2 text-base font-bold transition-colors hover:text-sky-300">
              <Icon icon="logos:python" />
              Python / FastAPI / PyQt6
            </span>
            <span className="flex items-center gap-2 text-base font-bold transition-colors hover:text-sky-300">
              <Icon icon="logos:java" />
              Java / Swing / Spring
            </span>
            <span className="flex items-center gap-2 text-base font-bold transition-colors hover:text-sky-300">
              <Icon icon="logos:mysql-icon" />
              MySQL / SQLite 3NF
            </span>
            <span className="flex items-center gap-2 text-base font-bold transition-colors hover:text-sky-300">
              <Icon icon="logos:google-gemini" />
              Gemini AI &amp; OpenCV
            </span>
            <span className="flex items-center gap-2 text-base font-bold transition-colors hover:text-sky-300">
              <Icon icon="logos:git-icon" />
              Git / GitHub
            </span>
          </div>
        </div>
      </header>

      {/* About & Core Strengths */}
      <section id="about" className="relative bg-[#060e1a] px-6 py-28 border-t border-sky-950/60">
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-20 text-center reveal-on-scroll">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1 text-xs font-mono font-semibold text-sky-400 uppercase tracking-wider mb-4">
              Về tôi &amp; Mục tiêu nghề nghiệp
            </div>
            <h2 className="mb-6 text-3xl font-bold md:text-5xl text-white">Xây dựng phần mềm thực chiến</h2>
            <p className="mx-auto max-w-3xl text-base text-slate-300">
              Tôi là <strong>Nguyễn Mạnh Quyết</strong> (Hoài Đức, Hà Nội), sinh viên Công nghệ Thông tin — Kỹ thuật Phần mềm tại <strong>Trường Đại học Công nghệ Đông Á</strong> (2023 – 2028). Định hướng phát triển thành Lập trình viên Full-stack vững chuyên môn trong 2–3 năm tới.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="glass-card group rounded-2xl p-8 transition-colors hover:border-sky-400/40 reveal-on-scroll stagger-1">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500/15 border border-sky-400/25 shadow-lg shadow-sky-500/20 transition-transform group-hover:scale-110">
                <Icon icon="lucide:server" className="text-2xl text-sky-400" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-white">01 — Backend &amp; CSDL 3NF</h3>
              <p className="leading-relaxed text-slate-300 text-sm">
                Thiết kế kiến trúc MVC / 5 tầng, phân quyền RBAC, bảo mật Bcrypt/SHA-256/Helmet, chuẩn hóa CSDL 3NF (MySQL, SQLite, PostgreSQL) và tối ưu truy vấn.
              </p>
            </div>

            <div className="glass-card group relative overflow-hidden rounded-2xl p-8 transition-colors hover:border-amber-400/40 reveal-on-scroll stagger-2">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-400/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative z-10 mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-400/15 border border-amber-400/25 shadow-lg shadow-amber-400/20 transition-transform group-hover:scale-110">
                <Icon icon="lucide:layers" className="text-2xl text-amber-400" />
              </div>
              <h3 className="relative z-10 mb-3 text-xl font-semibold text-white">02 — Full-stack &amp; Desktop</h3>
              <p className="relative z-10 leading-relaxed text-slate-300 text-sm">
                Phát triển Web với Node.js (Express 5), FastAPI, PHP, RESTful API, Bootstrap 5 / Tailwind CSS cùng ứng dụng Desktop bằng Java Swing, PyQt6 và Tkinter.
              </p>
            </div>

            <div className="glass-card group rounded-2xl p-8 transition-colors hover:border-emerald-400/40 reveal-on-scroll stagger-3">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 border border-emerald-400/25 shadow-lg shadow-emerald-500/20 transition-transform group-hover:scale-110">
                <Icon icon="lucide:sparkles" className="text-2xl text-emerald-400" />
              </div>
              <h3 className="mb-3 text-xl font-semibold text-white">03 — AI &amp; Thị giác máy tính</h3>
              <p className="leading-relaxed text-slate-300 text-sm">
                Tự cài đặt thuật toán Xử lý ảnh &amp; ML bằng NumPy (lọc ảnh, Sobel, Multinomial Naïve Bayes), tích hợp OpenCV, YOLOv8 và Google Gemini API streaming.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack & Engineering Skills (4 nhóm đồng bộ CV) */}
      <section id="skills" className="relative bg-[#081322] px-6 py-24 border-t border-sky-950/60">
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-14 text-center reveal-on-scroll">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1 text-xs font-mono font-semibold text-sky-400 uppercase tracking-wider mb-3">
              Công nghệ thực chiến
            </div>
            <h2 className="mb-4 text-3xl font-bold md:text-4xl text-white">Tech Stack &amp; Engineering Skills</h2>
            <p className="text-slate-300 max-w-xl mx-auto text-sm">
              Hệ thống ngôn ngữ, framework, AI/Thị giác máy tính và công cụ được áp dụng trực tiếp vào các đồ án và dự án cá nhân.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-card rounded-2xl p-6 reveal-on-scroll stagger-1">
              <div className="flex items-center gap-2 mb-4 text-white font-semibold">
                <Icon icon="lucide:code-2" className="text-sky-400 text-lg" />
                <span>Ngôn ngữ lập trình</span>
              </div>
              <div className="space-y-3 font-mono text-xs text-slate-300">
                <div className="bg-[#0b1b30]/80 p-2.5 rounded-xl border border-sky-400/10">
                  <div className="font-bold text-white">Java</div>
                  <div className="text-[11px] text-slate-400">OOP, Java Swing, Spring / Jakarta EE</div>
                </div>
                <div className="bg-[#0b1b30]/80 p-2.5 rounded-xl border border-sky-400/10">
                  <div className="font-bold text-white">Python</div>
                  <div className="text-[11px] text-slate-400">FastAPI, PyQt6, NumPy, AI/CV</div>
                </div>
                <div className="bg-[#0b1b30]/80 p-2.5 rounded-xl border border-sky-400/10">
                  <div className="font-bold text-white">JavaScript (Node.js)</div>
                  <div className="text-[11px] text-slate-400">Express.js, AJAX, Async/Await</div>
                </div>
                <div className="bg-[#0b1b30]/80 p-2.5 rounded-xl border border-sky-400/10">
                  <div className="font-bold text-white">C / C++ / C#</div>
                  <div className="text-[11px] text-slate-400">OpenGL 3D, DSA &amp; .NET</div>
                </div>
                <div className="bg-[#0b1b30]/80 p-2.5 rounded-xl border border-sky-400/10">
                  <div className="font-bold text-white">PHP &amp; SQL</div>
                  <div className="text-[11px] text-slate-400">MVC Web, Queries &amp; 3NF</div>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 reveal-on-scroll stagger-2">
              <div className="flex items-center gap-2 mb-4 text-white font-semibold">
                <Icon icon="lucide:globe" className="text-amber-400 text-lg" />
                <span>Web &amp; Backend</span>
              </div>
              <div className="space-y-3 font-mono text-xs text-slate-300">
                <div className="bg-[#0b1b30]/80 p-2.5 rounded-xl border border-sky-400/10">
                  <div className="font-bold text-white">Express.js (Node.js)</div>
                  <div className="text-[11px] text-slate-400">MVC, RBAC, Bcrypt, Helmet</div>
                </div>
                <div className="bg-[#0b1b30]/80 p-2.5 rounded-xl border border-sky-400/10">
                  <div className="font-bold text-white">FastAPI &amp; Uvicorn</div>
                  <div className="text-[11px] text-slate-400">Python Web API &amp; Real-time Demo</div>
                </div>
                <div className="bg-[#0b1b30]/80 p-2.5 rounded-xl border border-sky-400/10">
                  <div className="font-bold text-white">RESTful API</div>
                  <div className="text-[11px] text-slate-400">Endpoints, JSON &amp; AJAX</div>
                </div>
                <div className="bg-[#0b1b30]/80 p-2.5 rounded-xl border border-sky-400/10">
                  <div className="font-bold text-white">EJS / Bootstrap 5 / Tailwind</div>
                  <div className="text-[11px] text-slate-400">Responsive UI &amp; Chart.js</div>
                </div>
                <div className="bg-[#0b1b30]/80 p-2.5 rounded-xl border border-sky-400/10">
                  <div className="font-bold text-white">Spring Boot / Jakarta EE</div>
                  <div className="text-[11px] text-slate-400">Java Enterprise Backend</div>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 reveal-on-scroll stagger-3">
              <div className="flex items-center gap-2 mb-4 text-white font-semibold">
                <Icon icon="lucide:sparkles" className="text-emerald-400 text-lg" />
                <span>Desktop &amp; AI / CV</span>
              </div>
              <div className="space-y-3 font-mono text-xs text-slate-300">
                <div className="bg-[#0b1b30]/80 p-2.5 rounded-xl border border-sky-400/10">
                  <div className="font-bold text-white">PyQt6 / Java Swing / Tkinter</div>
                  <div className="text-[11px] text-slate-400">Multi-threaded &amp; 5-Layer GUI</div>
                </div>
                <div className="bg-[#0b1b30]/80 p-2.5 rounded-xl border border-sky-400/10">
                  <div className="font-bold text-white">NumPy &amp; Matplotlib</div>
                  <div className="text-[11px] text-slate-400">Spatial Filters, Sobel, Naïve Bayes</div>
                </div>
                <div className="bg-[#0b1b30]/80 p-2.5 rounded-xl border border-sky-400/10">
                  <div className="font-bold text-white">OpenCV &amp; YOLOv8</div>
                  <div className="text-[11px] text-slate-400">Computer Vision &amp; Object Detection</div>
                </div>
                <div className="bg-[#0b1b30]/80 p-2.5 rounded-xl border border-sky-400/10">
                  <div className="font-bold text-white">Google Gemini API</div>
                  <div className="text-[11px] text-slate-400">GenAI Streaming &amp; AI Agents</div>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 reveal-on-scroll stagger-4">
              <div className="flex items-center gap-2 mb-4 text-white font-semibold">
                <Icon icon="lucide:database" className="text-sky-400 text-lg" />
                <span>CSDL &amp; Công cụ</span>
              </div>
              <div className="space-y-3 font-mono text-xs text-slate-300">
                <div className="bg-[#0b1b30]/80 p-2.5 rounded-xl border border-sky-400/10">
                  <div className="font-bold text-white">MySQL &amp; SQLite</div>
                  <div className="text-[11px] text-slate-400">3NF Schema, Indexing (&lt;1s / 5k+ rows)</div>
                </div>
                <div className="bg-[#0b1b30]/80 p-2.5 rounded-xl border border-sky-400/10">
                  <div className="font-bold text-white">PostgreSQL (Supabase)</div>
                  <div className="text-[11px] text-slate-400">Relational &amp; Cloud Database</div>
                </div>
                <div className="bg-[#0b1b30]/80 p-2.5 rounded-xl border border-sky-400/10">
                  <div className="font-bold text-white">Git &amp; GitHub</div>
                  <div className="text-[11px] text-slate-400">github.com/quyetbe · Teamwork</div>
                </div>
                <div className="bg-[#0b1b30]/80 p-2.5 rounded-xl border border-sky-400/10">
                  <div className="font-bold text-white">UML &amp; ERD · Testing</div>
                  <div className="text-[11px] text-slate-400">Phân tích thiết kế &amp; Kiểm thử tự động</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="relative overflow-hidden border-t border-sky-950/60 bg-[#060e1a] px-6 py-28">
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end reveal-on-scroll">
            <div>
              <h2 className="mb-3 text-3xl font-bold md:text-4xl text-white">Dự án tiêu biểu</h2>
              <p className="text-slate-300 text-sm">
                Các sản phẩm Web, Desktop, AI &amp; Thị giác máy tính tôi trực tiếp xây dựng cùng mã nguồn trên GitHub.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", label: "Tất cả" },
                { id: "web", label: "Web & Backend" },
                { id: "ai", label: "AI & CV" },
                { id: "desktop", label: "Desktop & Java" },
                { id: "graphics", label: "3D Graphics" },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedFilter(cat.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                    selectedFilter === cat.id
                      ? "bg-sky-500 text-slate-950 shadow-md shadow-sky-500/30 font-bold"
                      : "bg-white/5 text-slate-400 hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "CineStar Cinema — Đặt vé & Suất chiếu",
                category: "Web & Backend",
                cats: ["web"],
                period: "10/2026 – 12/2026",
                desc: "Web đặt vé rạp chiếu phim kiến trúc MVC, phân quyền RBAC 4 vai trò, thuật toán chống xung đột suất chiếu AJAX, khóa ghế 5 phút, vé QR chống gian lận & 16 test cases tự động.",
                tags: ["Node.js", "Express 5", "SQLite 3NF", "EJS", "QRCode"],
                github: "https://github.com/quyetbe/cinema-booking-system",
                accent: "sky",
              },
              {
                title: "Khử nhiễu Ảnh & Phát hiện Biên Sobel",
                category: "AI & Computer Vision",
                cats: ["ai", "web"],
                period: "10/2026 – 11/2026",
                desc: "Tự cài đặt bằng NumPy tích chập 2D, lọc Trung bình, Trung vị 3×3/5×5/7×7 & biên Sobel 3×3 (sai số 0.0 vs OpenCV), 108 kịch bản thực nghiệm & Web Demo FastAPI.",
                tags: ["Python 3", "NumPy", "FastAPI", "OpenCV", "Matplotlib"],
                github: "https://github.com/quyetbe/spatial-image-denoising-sobel",
                accent: "emerald",
              },
              {
                title: "Quản lý Thời khóa biểu & Phòng học",
                category: "Desktop & Java",
                cats: ["desktop"],
                period: "09/2026 – 10/2026",
                desc: "Ứng dụng Desktop Java Swing & MySQL theo kiến trúc 5 tầng; phân quyền RBAC, băm mật khẩu SHA-256 và thuật toán tự động phát hiện xung đột lịch phòng học.",
                tags: ["Java Swing", "MySQL", "RBAC", "SHA-256"],
                github: "https://github.com/quyetbe/university-timetable-management",
                accent: "amber",
              },
              {
                title: "PetShop Pro — Cửa hàng Thú cưng AI",
                category: "Desktop & AI",
                cats: ["desktop", "ai"],
                period: "07/2026 – 09/2026",
                desc: "Phần mềm POS, quản lý kho, xuất hóa đơn PDF & bản Web; tối ưu SQLite 5.000+ bản ghi <1s và tích hợp Google Gemini API streaming trên QThread.",
                tags: ["Python", "PyQt6", "SQLite", "Gemini API"],
                github: "https://github.com/quyetbe/pet-hakai-ecommerce",
                accent: "sky",
              },
              {
                title: "Phân loại Email Rác (Spam Classification)",
                category: "AI & ML",
                cats: ["ai", "web"],
                period: "08/2026 – 09/2026",
                desc: "Tự cài đặt Multinomial Naïve Bayes (Python, NumPy); xây dựng giao diện Desktop (Tkinter) và Web Dashboard kết nối qua REST API.",
                tags: ["Python", "NumPy", "Tkinter", "REST API"],
                github: "https://github.com/quyetbe",
                accent: "amber",
              },
              {
                title: "3D Stage Graphics Simulation",
                category: "3D & OpenGL",
                cats: ["graphics"],
                period: "03/2026 – 04/2026",
                desc: "Ứng dụng mô phỏng sân khấu 3D bằng C++/OpenGL với hệ thống ánh sáng Phong Lighting, camera tự do và đèn spotlight chuyển động ở 60 FPS.",
                tags: ["C++", "OpenGL", "GLUT", "Phong Lighting"],
                github: "https://github.com/quyetbe",
                accent: "emerald",
              },
            ]
              .filter((p) => selectedFilter === "all" || p.cats.includes(selectedFilter))
              .map((project, idx) => (
                <div
                  key={project.title}
                  className={`glass-card flex flex-col justify-between rounded-2xl p-7 transition-all hover:border-sky-400/50 reveal-on-scroll stagger-${(idx % 3) + 1}`}
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between text-xs font-mono text-slate-400">
                      <span className="text-sky-400 font-semibold">{project.category}</span>
                      <span>{project.period}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                    <p className="text-xs text-slate-300 mb-4 leading-relaxed">{project.desc}</p>
                    <div className="flex flex-wrap gap-1 mb-6">
                      {project.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded bg-[#0b1b30] px-2 py-0.5 text-[10px] font-mono text-sky-400 border border-sky-400/20"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full rounded-xl bg-white/5 py-2.5 text-center text-xs font-semibold text-white hover:bg-sky-500 hover:text-slate-950 transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <Icon icon="lucide:github" className="text-sm" />
                    <span>Xem mã nguồn trên GitHub</span>
                  </a>
                </div>
              ))}
          </div>

          {/* Dự án khác & Mã nguồn mở */}
          <div className="mt-10 glass-card rounded-2xl p-6 border border-sky-400/20 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-mono text-sky-400 mb-1">Dự án khác &amp; Mã nguồn mở (2023 – Hiện tại)</div>
              <p className="text-sm text-slate-300">
                Web quản lý điểm sinh viên (PHP/MySQL 3NF), nhận diện biển báo giao thông (YOLOv8) &amp; các đồ án nhóm EAUT.
              </p>
            </div>
            <a
              href="https://github.com/quyetbe"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-sky-400/35 bg-sky-500/10 px-5 py-2.5 text-xs font-bold text-sky-300 hover:bg-sky-400 hover:text-slate-950 transition-all"
            >
              <Icon icon="lucide:github" className="text-base" />
              <span>github.com/quyetbe</span>
            </a>
          </div>
        </div>
      </section>

      {/* Education & Role (Equal Height 3-Pillar Grid) */}
      <section id="education" className="relative border-t border-sky-950/60 bg-[#081322] px-6 py-28">
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-16 text-center reveal-on-scroll">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1 text-xs font-mono font-semibold text-sky-400 uppercase tracking-wider mb-3">
              Học vấn &amp; Định hướng
            </div>
            <h2 className="mb-4 text-3xl font-bold md:text-5xl text-white">Nền tảng đào tạo &amp; Tư duy kỹ sư</h2>
            <p className="mx-auto max-w-xl text-base text-slate-300">
              Kết hợp kiến thức học thuật chính quy tại Trường Đại học Công nghệ Đông Á cùng mục tiêu nghề nghiệp rõ ràng.
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3 items-stretch">
            {/* Pillar 1: Education */}
            <div className="glass-card flex flex-col justify-between rounded-2xl p-8 h-full border border-sky-400/20 hover:border-sky-400/50 transition-all hover:-translate-y-1 reveal-on-scroll stagger-1">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 px-3 py-1 text-xs font-mono font-semibold text-sky-400">
                    Học vấn chính quy
                  </span>
                  <span className="text-xs font-mono text-slate-400">2023 – 2028</span>
                </div>

                <div className="min-h-[64px] mb-6">
                  <h3 className="text-xl font-bold text-white mb-1">Trường Đại học Công nghệ Đông Á</h3>
                  <p className="text-xs text-slate-300">Công nghệ Thông tin — Kỹ thuật Phần mềm</p>
                </div>

                <ul className="space-y-4 mb-8 text-sm text-slate-300">
                  <li className="flex items-start gap-3">
                    <Icon icon="lucide:check" className="text-sky-400 text-base mt-0.5 shrink-0" />
                    <div>
                      <div className="font-semibold text-white text-xs">OOP &amp; Cấu trúc dữ liệu, Giải thuật</div>
                      <div className="text-[12px] text-slate-400">Nền tảng lập trình hướng đối tượng &amp; tối ưu thuật toán.</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Icon icon="lucide:check" className="text-sky-400 text-base mt-0.5 shrink-0" />
                    <div>
                      <div className="font-semibold text-white text-xs">Cơ sở dữ liệu &amp; Chuẩn hóa 3NF</div>
                      <div className="text-[12px] text-slate-400">MySQL, SQLite, PostgreSQL (Supabase).</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Icon icon="lucide:check" className="text-sky-400 text-base mt-0.5 shrink-0" />
                    <div>
                      <div className="font-semibold text-white text-xs">Phân tích thiết kế hệ thống (UML, ERD)</div>
                      <div className="text-[12px] text-slate-400">Use Case, Activity, ERD và kiểm thử phần mềm.</div>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="w-full h-11 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-slate-300">
                Hoài Đức, Hà Nội · EAUT
              </div>
            </div>

            {/* Pillar 2: Career Goals */}
            <div className="glass-card flex flex-col justify-between rounded-2xl p-8 h-full border border-sky-400/50 bg-[#0a182e]/80 shadow-[0_0_40px_-10px_rgba(14,165,233,0.3)] transition-all hover:-translate-y-1 reveal-on-scroll stagger-2">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 text-xs font-mono font-semibold text-emerald-400">
                    Mục tiêu nghề nghiệp
                  </span>
                  <span className="text-xs font-mono text-emerald-400 font-semibold">Sẵn sàng</span>
                </div>

                <div className="min-h-[64px] mb-6">
                  <h3 className="text-xl font-bold text-white mb-1">Thực tập sinh Lập trình</h3>
                  <p className="text-xs text-slate-300">Backend · Full-stack · Python</p>
                </div>

                <ul className="space-y-4 mb-8 text-sm text-slate-200">
                  <li className="flex items-start gap-3">
                    <Icon icon="lucide:target" className="text-emerald-400 text-base mt-0.5 shrink-0" />
                    <div>
                      <div className="font-semibold text-white text-xs">Mục tiêu ngắn hạn</div>
                      <div className="text-[12px] text-slate-400">Vận dụng Node.js, Java, Python và CSDL vào dự án thực tế, rèn luyện quy trình chuyên nghiệp.</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Icon icon="lucide:trending-up" className="text-emerald-400 text-base mt-0.5 shrink-0" />
                    <div>
                      <div className="font-semibold text-white text-xs">Mục tiêu dài hạn (2–3 năm)</div>
                      <div className="text-[12px] text-slate-400">Phát triển thành Lập trình viên Full-stack vững chuyên môn.</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Icon icon="lucide:heart" className="text-emerald-400 text-base mt-0.5 shrink-0" />
                    <div>
                      <div className="font-semibold text-white text-xs">Sở thích</div>
                      <div className="text-[12px] text-slate-400">Nghiên cứu công nghệ mới &amp; AI Agents · Mã nguồn mở · Nghe nhạc / Chơi game.</div>
                    </div>
                  </li>
                </ul>
              </div>

              <a
                href="CVNguyenManhQuyet.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 via-emerald-500 to-amber-400 text-xs font-bold text-slate-950 shadow-md shadow-sky-500/25 transition-all hover:opacity-95"
              >
                <Icon icon="lucide:file-down" className="text-sm" />
                <span>Xem / Tải CV (PDF)</span>
              </a>
            </div>

            {/* Pillar 3: Engineering Mindset */}
            <div className="glass-card flex flex-col justify-between rounded-2xl p-8 h-full border border-sky-400/20 hover:border-amber-400/50 transition-all hover:-translate-y-1 reveal-on-scroll stagger-3">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 px-3 py-1 text-xs font-mono font-semibold text-amber-400">
                    Tư duy kỹ sư
                  </span>
                  <span className="text-xs font-mono text-slate-400">Quy trình</span>
                </div>

                <div className="min-h-[64px] mb-6">
                  <h3 className="text-xl font-bold text-white mb-1">Quy trình 4 Bước</h3>
                  <p className="text-xs text-slate-400">How I Build Software · SDLC</p>
                </div>

                <ul className="space-y-4 mb-8 text-sm text-slate-300">
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs font-bold text-amber-400 mt-0.5">01</span>
                    <div>
                      <div className="font-semibold text-white text-xs">Understand</div>
                      <div className="text-[12px] text-slate-400">Phân tích bản chất nghiệp vụ và yêu cầu cốt lõi bài toán.</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs font-bold text-amber-400 mt-0.5">02</span>
                    <div>
                      <div className="font-semibold text-white text-xs">Design</div>
                      <div className="text-[12px] text-slate-400">Quy hoạch kiến trúc MVC/5 tầng, UML, ERD và schema 3NF.</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs font-bold text-amber-400 mt-0.5">03</span>
                    <div>
                      <div className="font-semibold text-white text-xs">Build</div>
                      <div className="text-[12px] text-slate-400">Lập trình chuẩn OOP, phân quyền RBAC, bảo mật &amp; code sạch.</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs font-bold text-amber-400 mt-0.5">04</span>
                    <div>
                      <div className="font-semibold text-white text-xs">Improve</div>
                      <div className="text-[12px] text-slate-400">Kiểm thử tự động, đối chiếu độ chính xác và tối ưu hóa.</div>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="w-full h-11 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-slate-300">
                Clean Architecture &amp; Testing
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative border-t border-sky-950/60 bg-[#060e1a] px-6 py-24">
        <div className="relative z-10 mx-auto max-w-4xl text-center reveal-on-scroll">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1 text-xs font-mono font-semibold text-sky-400 uppercase tracking-wider mb-4">
            Liên hệ & Hợp tác
          </div>
          <h2 className="mb-4 text-3xl font-bold md:text-5xl text-white">Sẵn sàng kết nối dự án mới</h2>
          <p className="mx-auto max-w-xl text-base text-slate-300 mb-12">
            Tôi luôn sẵn sàng cho các cơ hội thực tập, cộng tác phát triển phần mềm desktop, web hoặc tích hợp AI. Hãy kết nối qua các kênh dưới đây.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 text-left reveal-on-scroll stagger-1">
            <div className="glass-card rounded-2xl p-6 border-sky-900/40 flex flex-col justify-between">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-400">
                  <Icon icon="lucide:mail" className="text-xl" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-400 font-mono">Email trực tiếp</div>
                  <div className="text-sm font-semibold text-white truncate">quyetnm.it@gmail.com</div>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-3 border-t border-sky-900/50">
                <a href="mailto:quyetnm.it@gmail.com" className="flex-1 rounded-xl bg-sky-500 py-2 text-center text-xs font-bold text-slate-950 hover:bg-sky-400 transition-colors shadow-sm">
                  Gửi thư
                </a>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 border-sky-900/40 flex flex-col justify-between">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 border border-amber-400/30 text-amber-400">
                  <Icon icon="lucide:phone" className="text-xl" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">Số điện thoại / Hotline</div>
                  <div className="text-sm font-semibold text-white">0862 140 010</div>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-3 border-t border-sky-900/50">
                <a href="tel:0862140010" className="flex-1 rounded-xl bg-amber-400 py-2 text-center text-xs font-bold text-slate-950 hover:bg-amber-300 transition-colors shadow-sm">
                  Gọi ngay
                </a>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 border-sky-900/40 flex flex-col justify-between">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/15 border border-emerald-400/30 text-emerald-400">
                  <Icon icon="lucide:github" className="text-xl" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-400 font-mono">GitHub &amp; Mã nguồn mở</div>
                  <div className="text-sm font-semibold text-white truncate">github.com/quyetbe</div>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-3 border-t border-sky-900/50">
                <a href="https://github.com/quyetbe" target="_blank" rel="noopener noreferrer" className="flex-1 rounded-xl bg-emerald-400 py-2 text-center text-xs font-bold text-slate-950 hover:bg-emerald-300 transition-colors shadow-sm">
                  Mở GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Social Media Connect Grid (Facebook, Instagram, TikTok, Zalo) */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 text-left">
            {/* Facebook */}
            <a
              href="https://www.facebook.com/share/1JjB664M2C/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card group p-5 rounded-2xl flex flex-col justify-between border-sky-900/30 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all hover:-translate-y-1 reveal-on-scroll stagger-1"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/15 border border-blue-500/30 text-blue-400">
                  <Icon icon="logos:facebook" className="text-xl" />
                </div>
                <Icon icon="lucide:external-link" className="text-xs text-slate-500 group-hover:text-blue-400 transition-colors" />
              </div>
              <div>
                <div className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors">Facebook</div>
                <div className="text-[11px] text-slate-400 truncate">Nguyễn Mạnh Quyết</div>
              </div>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/teyuq05?igsi=MTQzZ291OG15cGgyeg=="
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card group p-5 rounded-2xl flex flex-col justify-between border-sky-900/30 hover:border-pink-500/50 hover:bg-pink-500/10 transition-all hover:-translate-y-1 reveal-on-scroll stagger-2"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-500/15 border border-pink-500/30 text-pink-400">
                  <Icon icon="skill-icons:instagram" className="text-xl" />
                </div>
                <Icon icon="lucide:external-link" className="text-xs text-slate-500 group-hover:text-pink-400 transition-colors" />
              </div>
              <div>
                <div className="text-sm font-bold text-white group-hover:text-pink-300 transition-colors">Instagram</div>
                <div className="text-[11px] text-slate-400 truncate">@teyuq05</div>
              </div>
            </a>

            {/* TikTok */}
            <a
              href="https://www.tiktok.com/@chua_moi_tinh_dau_u?_r=1&_t=ZS-99TxCDC27cr"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card group p-5 rounded-2xl flex flex-col justify-between border-sky-900/30 hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all hover:-translate-y-1 reveal-on-scroll stagger-3"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 border border-white/10 text-white">
                  <Icon icon="logos:tiktok-icon" className="text-xl" />
                </div>
                <Icon icon="lucide:external-link" className="text-xs text-slate-500 group-hover:text-cyan-400 transition-colors" />
              </div>
              <div>
                <div className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">TikTok</div>
                <div className="text-[11px] text-slate-400 truncate">@chua_moi_tinh_dau_u</div>
              </div>
            </a>

            {/* Zalo */}
            <a
              href="https://zalo.me/0862140010"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card group p-5 rounded-2xl flex flex-col justify-between border-sky-900/30 hover:border-sky-400/50 hover:bg-sky-500/10 transition-all hover:-translate-y-1 reveal-on-scroll stagger-4"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-400 font-bold text-xs font-mono">
                  Zalo
                </div>
                <Icon icon="lucide:external-link" className="text-xs text-slate-500 group-hover:text-sky-400 transition-colors" />
              </div>
              <div>
                <div className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors">Zalo Chat</div>
                <div className="text-[11px] text-slate-400 truncate">0862 140 010</div>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-sky-950/70 bg-[#050c17] px-6 pb-12 pt-16">
        <div className="mx-auto mb-12 grid max-w-7xl grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <a href="#home" className="mb-4 flex items-center gap-2">
              <Icon icon="lucide:terminal" className="text-xl text-sky-400" />
              <span className="text-lg font-bold uppercase tracking-widest text-white">
                NGUYỄN MẠNH QUYẾT
              </span>
            </a>
            <p className="max-w-md text-sm text-slate-400 leading-relaxed mb-6">
              Thực tập sinh Lập trình Phần mềm (Backend / Full-stack / Python). Sinh viên Công nghệ Thông tin — Kỹ thuật Phần mềm, Trường Đại học Công nghệ Đông Á (2023 – 2028).
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://github.com/quyetbe"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 transition-all hover:text-emerald-400 hover:border-emerald-400/50 hover:scale-105"
                title="GitHub"
              >
                <Icon icon="lucide:github" className="text-lg" />
              </a>
              <a
                href="https://www.facebook.com/share/1JjB664M2C/"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card flex h-10 w-10 items-center justify-center rounded-xl text-slate-400 transition-all hover:text-blue-400 hover:border-blue-400/50 hover:scale-105"
                title="Facebook"
              >
                <Icon icon="logos:facebook" className="text-lg" />
              </a>
              <a
                href="https://www.instagram.com/teyuq05?igsi=MTQzZ291OG15cGgyeg=="
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card flex h-10 w-10 items-center justify-center rounded-xl text-slate-400 transition-all hover:text-pink-400 hover:border-pink-400/50 hover:scale-105"
                title="Instagram"
              >
                <Icon icon="skill-icons:instagram" className="text-lg" />
              </a>
              <a
                href="https://www.tiktok.com/@chua_moi_tinh_dau_u?_r=1&_t=ZS-99TxCDC27cr"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card flex h-10 w-10 items-center justify-center rounded-xl text-slate-400 transition-all hover:text-white hover:border-cyan-400/50 hover:scale-105"
                title="TikTok"
              >
                <Icon icon="logos:tiktok-icon" className="text-lg" />
              </a>
              <a
                href="https://zalo.me/0862140010"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card flex h-10 w-10 items-center justify-center rounded-xl text-sky-400 font-bold text-xs transition-all hover:text-sky-300 hover:border-sky-400/50 hover:scale-105"
                title="Zalo Chat"
              >
                Zalo
              </a>
              <a
                href="mailto:quyetnm.it@gmail.com"
                className="glass-card flex h-10 w-10 items-center justify-center rounded-xl text-slate-400 transition-all hover:text-sky-400 hover:border-sky-400/50 hover:scale-105"
                title="Gửi Email"
              >
                <Icon icon="lucide:mail" className="text-lg" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-white text-sm">Điều hướng</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><a href="#about" className="transition-colors hover:text-sky-300">Về tôi</a></li>
              <li><a href="#skills" className="transition-colors hover:text-sky-300">Kỹ năng</a></li>
              <li><a href="#projects" className="transition-colors hover:text-sky-300">Dự án tiêu biểu</a></li>
              <li><a href="#education" className="transition-colors hover:text-sky-300">Học vấn &amp; Tư duy</a></li>
              <li><a href="CVNguyenManhQuyet.pdf" target="_blank" rel="noopener noreferrer" className="transition-colors text-amber-300 hover:text-amber-200">Tải CV (PDF)</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-white text-sm">Liên hệ</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><a href="mailto:quyetnm.it@gmail.com" className="transition-colors hover:text-sky-300">quyetnm.it@gmail.com</a></li>
              <li><a href="tel:0862140010" className="transition-colors hover:text-sky-300">0862 140 010</a></li>
              <li><a href="https://github.com/quyetbe" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-emerald-300">github.com/quyetbe</a></li>
              <li><span className="text-slate-500">Hoài Đức, Hà Nội, Việt Nam</span></li>
            </ul>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-sky-950/80 pt-8 text-xs text-slate-400 md:flex-row">
          <p>&copy; 2026 Nguyễn Mạnh Quyết. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
            <span className="text-slate-300">Available for Opportunities</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
