import { useState, useEffect, useRef } from "react";

/* ─── DATA ─── */
const PROJECTS = [
  {
    id: 1, category: "Mobile App", title: "모바일 출입증 앱",
    titleEn: "Mobile Access Card Application", period: "2022 — 2024",
    role: "Development PL", teamSize: "3~5명",
    description: "하이브리드앱(Android/iOS) 개발 및 앱스토어·플레이스토어 배포를 수행했습니다. Android NFC(HCE) 및 iOS BLE 근거리 통신을 활용한 모바일 출입 제어 기능을 구현하여, 물리 카드 없이 스마트폰만으로 출입이 가능한 시스템을 완성했습니다.",
    highlights: ["경희대학교 통합앱 아키텍처 설계 및 구현 (PL)", "Android NFC(HCE) 기반 출입 제어 모듈 개발", "iOS BLE 통신 기반 비접촉 출입 인증 구현", "하이브리드앱 빌드·서명·스토어 배포 전 과정 수행", "모바일 신분증 보안 체계 구축 (QR/BLE/NFC)", "RESTful API 설계 및 팀 리드"],
    clients: ["경희대학교", "서울대학교병원 CMI", "분당서울대학교병원"],
    tech: ["Android(Hybrid)", "iOS(Hybrid)", "NFC/HCE", "BLE", "Java", "VueJS", "Spring Boot", "Tibero"],
    impact: "5개 기관 도입",
  },
  {
    id: 2, category: "Smart Campus SI", title: "스마트캠퍼스 구축 사업",
    titleEn: "Smart Campus System Integration", period: "2022 — 2025",
    role: "Developer / PM", teamSize: "3~4명",
    description: "대학 및 병원 대상 스마트캠퍼스 솔루션 구축 SI 사업. 바이패스 응용프로그램, 암복호화 시스템, 인증 API, 카드발급 시스템 등 다양한 모듈을 설계·개발하고 프로젝트 매니징까지 수행했습니다.",
    highlights: ["상명대학교 스마트캠퍼스 PM으로 프로젝트 전반 관리", "제주한라대학교 바이패스 앱 및 암복호화 시스템 구현", "신성대학교 헤이영 모바일앱 연동 출입통제 데몬 개발", "국립소방병원 출입통제시스템 개발 (진행중)"],
    clients: ["국립소방병원", "상명대학교", "제주한라대학교", "신성대학교", "차의과대학교"],
    tech: ["Java", "JSP", "Python", "Oracle", "MariaDB", "Linux"],
    impact: "6개+ 기관 납품",
  },
  {
    id: 3, category: "Enterprise System", title: "출입통제 · 식수 · 전자출결 통합 시스템",
    titleEn: "Integrated Access & Attendance Management", period: "2020 — 현재 (5년+)",
    role: "System Maintainer", teamSize: "2명",
    description: "서울대학교병원, 보라매병원, 중앙대학교병원의 직원증 활용 시스템 통합 유지보수. 출입통제, 식수관리, 카드발급, 전자출결 시스템의 기능 개선, 외부 API 연동, 시스템 안정성 향상을 담당하고 있습니다.",
    highlights: ["3개 대형 병원 시스템 5년 이상 안정적 운영", "전자출결 시스템 기능 개선 및 고도화", "외부업체 API 연동 개발", "서버 통폐합 및 시스템 안정화 (OCS 고도화)"],
    clients: ["서울대학교병원", "보라매병원", "중앙대학교병원"],
    tech: ["Java", "Spring Framework", "JSP", "MSSQL", "Oracle", "Windows Server"],
    impact: "5년+ 무중단 운영",
  },
];

const CAREER = [
  { company: "(주)싸이버원", period: "2020.02 — 현재", duration: "6년 2개월", role: "웹개발R&D센터 스마트개발팀 차장", desc: "출입통제, 식수관리, 전자출결, 카드/태그 발급 시스템 개발 및 유지보수. 하이브리드앱(Android NFC HCE, iOS BLE) 기반 모바일 출입 제어 시스템 구축. 대학·병원 대상 스마트 시스템 SI 사업 수행.", active: true },
  { company: "(주)제이엠소프트랩", period: "2017.06 — 2019.11", duration: "2년 6개월", role: "기술연구소 차장", desc: "웹사이트 개발 및 관리. 버스관제 시스템, 예매시스템, 하이브리드앱 개발.", active: false },
  { company: "(주)크립텍스", period: "2016.10 — 2017.06", duration: "9개월", role: "기술연구소 과장", desc: "무인세탁소 세탁물 관리 웹 시스템 개발. 세탁물 추적 관리 및 데이터 분석.", active: false },
  { company: "(주)코테크", period: "2014.09 — 2016.10", duration: "2년 2개월", role: "연구개발팀 사원", desc: "금융투자협회 홈페이지 등 유지보수 및 관리. 전자정부프레임워크 기반 개발.", active: false },
];

const SKILLS = {
  Backend: ["Java", "Spring Framework", "Spring Boot", "Python"],
  Frontend: ["VueJS", "JSP", "HTML5/CSS3"],
  Database: ["Oracle", "MSSQL", "MariaDB", "Tibero"],
  Mobile: ["Android(Hybrid)", "iOS(Hybrid)", "하이브리드앱", "앱스토어 배포"],
  DevOps: ["Linux", "Windows Server", "Git"],
  Specialty: ["출입통제", "NFC(HCE)", "BLE 통신", "스마트캠퍼스", "카드발급", "RESTful API"],
};

const font = `'Pretendard', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`;
const mono = `'JetBrains Mono', 'SF Mono', 'Fira Code', monospace`;

/* ─── GLOBAL STYLES (injected once) ─── */
function useGlobalStyles() {
  useEffect(() => {
    if (document.getElementById("pf-styles")) return;
    const s = document.createElement("style");
    s.id = "pf-styles";
    s.textContent = `
      *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }

      /* Scroll progress bar */
      .pf-progress {
        position:fixed; top:0; left:0; height:3px; z-index:9999;
        background: linear-gradient(90deg, #0F5132, #2E8B57, #3CB371);
        transition: width 0.1s linear;
      }

      /* Reveal animations */
      .pf-reveal {
        opacity:0; transform:translateY(60px);
        transition: opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1);
      }
      .pf-reveal.visible { opacity:1; transform:translateY(0); }

      .pf-reveal-left {
        opacity:0; transform:translateX(-80px);
        transition: opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1);
      }
      .pf-reveal-left.visible { opacity:1; transform:translateX(0); }

      .pf-reveal-scale {
        opacity:0; transform:scale(0.85);
        transition: opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1);
      }
      .pf-reveal-scale.visible { opacity:1; transform:scale(1); }

      /* Hero name gradient */
      .pf-hero-name {
        background: linear-gradient(135deg, #0F5132 0%, #1a7a50 50%, #2E8B57 100%);
        -webkit-background-clip: text; background-clip: text;
        -webkit-text-fill-color: transparent;
        animation: pf-gradient-shift 6s ease infinite;
        background-size: 200% 200%;
      }
      @keyframes pf-gradient-shift {
        0%,100% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
      }

      /* Stat counter glow */
      .pf-stat-num {
        background: linear-gradient(135deg, #0F5132, #2E8B57);
        -webkit-background-clip: text; background-clip: text;
        -webkit-text-fill-color: transparent;
        filter: drop-shadow(0 0 20px rgba(15,81,50,0.15));
      }

      /* Card 3D tilt */
      .pf-card {
        transform-style: preserve-3d; perspective: 1000px;
        transition: transform 0.4s cubic-bezier(0.03,0.98,0.52,0.99), box-shadow 0.4s ease;
        will-change: transform; outline: none;
      }
      .pf-card:hover {
        box-shadow: 0 25px 60px rgba(15,81,50,0.1), 0 8px 24px rgba(0,0,0,0.06);
      }

      /* Skill tag hover */
      .pf-skill-tag {
        transition: all 0.3s cubic-bezier(0.16,1,0.3,1);
        cursor: default;
      }
      .pf-skill-tag:hover {
        background: #0F5132 !important;
        color: #fff !important;
        transform: translateY(-3px) scale(1.05);
        box-shadow: 0 8px 20px rgba(15,81,50,0.2);
      }

      /* Magnetic button */
      .pf-magnetic {
        transition: transform 0.3s cubic-bezier(0.03,0.98,0.52,0.99);
      }

      /* Timeline pulse */
      .pf-pulse {
        animation: pf-pulse-ring 2s ease-out infinite;
      }
      @keyframes pf-pulse-ring {
        0% { box-shadow: 0 0 0 0 rgba(15,81,50,0.4); }
        70% { box-shadow: 0 0 0 12px rgba(15,81,50,0); }
        100% { box-shadow: 0 0 0 0 rgba(15,81,50,0); }
      }

      /* Float */
      @keyframes pf-float {
        0%,100% { transform:translateY(0) rotate(0deg); }
        33% { transform:translateY(-18px) rotate(1.5deg); }
        66% { transform:translateY(-10px) rotate(-1deg); }
      }

      /* Gradient mesh background */
      .pf-mesh {
        position:absolute; border-radius:50%; filter:blur(80px);
        will-change:transform; pointer-events:none;
        animation: pf-mesh-move 20s ease-in-out infinite alternate;
      }
      @keyframes pf-mesh-move {
        0% { transform:translate(0,0) scale(1); }
        25% { transform:translate(5%,-8%) scale(1.1); }
        50% { transform:translate(-3%,5%) scale(0.95); }
        75% { transform:translate(8%,3%) scale(1.05); }
        100% { transform:translate(-5%,-5%) scale(1); }
      }

      /* Divider */
      .pf-divider { width:100%; overflow:hidden; line-height:0; }
      .pf-divider svg { width:100%; height:60px; }

      /* Grain overlay */
      .pf-grain {
        position:fixed; inset:0; pointer-events:none; z-index:9998; opacity:0.03;
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        background-repeat: repeat; background-size: 128px 128px;
      }

      /* Nav link underline */
      .pf-nav-link {
        position:relative; text-decoration:none;
        transition: color 0.3s ease;
      }
      .pf-nav-link::after {
        content:''; position:absolute; bottom:-4px; left:0;
        width:0; height:2px; background:#0F5132;
        transition: width 0.3s cubic-bezier(0.16,1,0.3,1);
      }
      .pf-nav-link:hover::after, .pf-nav-link.active::after { width:100%; }

      /* Fade in for domain list */
      @keyframes pf-fade-in {
        from { opacity:0; transform:translateX(-10px); }
        to { opacity:1; transform:translateX(0); }
      }

      /* Responsive */
      @media (max-width:768px) {
        .pf-about-grid { grid-template-columns:1fr !important; }
        .pf-detail-grid { grid-template-columns:1fr !important; }
        .pf-nav-links { display:none !important; }
        .pf-stats { flex-wrap:wrap !important; gap:24px !important; }
        .pf-hero-title { font-size:clamp(36px,10vw,72px) !important; }
      }
    `;
    document.head.appendChild(s);
  }, []);
}

/* ─── HOOKS ─── */
function useReveal(threshold = 0.12) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); obs.unobserve(el); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, vis];
}

/* ─── SCROLL PROGRESS ─── */
function ScrollProgress() {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const fn = () => { const h = document.documentElement; setWidth((h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100); };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return <div className="pf-progress" style={{ width: `${width}%` }} />;
}

/* ─── REVEAL WRAPPERS ─── */
function Reveal({ children, type = "up", delay = 0, style = {} }) {
  const [ref, vis] = useReveal();
  const cls = type === "left" ? "pf-reveal-left" : type === "scale" ? "pf-reveal-scale" : "pf-reveal";
  return (
    <div ref={ref} className={`${cls}${vis ? " visible" : ""}`} style={{ transitionDelay: `${delay}s`, ...style }}>
      {children}
    </div>
  );
}

/* ─── STAT COUNTER ─── */
function StatItem({ num, label, delay }) {
  const numVal = parseInt(num);
  const suffix = num.replace(/\d+/, "");
  const [count, setCount] = useState(0);
  const [ref, vis] = useReveal(0.3);
  const started = useRef(false);

  useEffect(() => {
    if (!vis || started.current) return;
    started.current = true;
    if (isNaN(numVal)) return;
    const t0 = performance.now();
    function tick(now) {
      const p = Math.min((now - t0) / 2000, 1);
      setCount(Math.floor(numVal * (1 - Math.pow(1 - p, 4))));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [vis, numVal]);

  return (
    <div ref={ref} style={{ opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(30px)", transition: `all 0.8s ease ${delay}s` }}>
      <div className="pf-stat-num" style={{ fontFamily: mono, fontSize: 42, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1 }}>
        {isNaN(numVal) ? num : count}{suffix}
      </div>
      <div style={{ fontFamily: mono, fontSize: 11, color: "#6B6B6B", marginTop: 8, letterSpacing: "0.1em", textTransform: "uppercase" }}>{label}</div>
    </div>
  );
}

/* ─── NAV ─── */
function Nav({ active }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const links = [
    { id: "about", label: "About" }, { id: "projects", label: "Projects" },
    { id: "career", label: "Career" }, { id: "skills", label: "Skills" }, { id: "contact", label: "Contact" },
  ];
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: "0 40px",
      background: scrolled ? "rgba(250,250,248,0.9)" : "transparent",
      backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
      borderBottom: scrolled ? "1px solid rgba(224,222,216,0.5)" : "1px solid transparent",
      transition: "all 0.4s ease",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", height: 64 }}>
        <a href="#" style={{ fontFamily: mono, fontSize: 14, color: "#0F5132", fontWeight: 700, textDecoration: "none", letterSpacing: "-0.02em" }}>
          KIM KIJU<span style={{ opacity: 0.4, fontWeight: 400 }}> / dev</span>
        </a>
        <div className="pf-nav-links" style={{ display: "flex", gap: 32 }}>
          {links.map(l => (
            <a key={l.id} href={`#${l.id}`}
              className={`pf-nav-link${active === l.id ? " active" : ""}`}
              style={{ fontFamily: font, fontSize: 13, fontWeight: active === l.id ? 600 : 400, color: active === l.id ? "#0F5132" : "#6B6B6B" }}>
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

/* ─── HERO ─── */
function Hero() {
  const [loaded, setLoaded] = useState(false);
  const sectionRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => { setTimeout(() => setLoaded(true), 200); }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let targetX = 50, targetY = 50, currentX = 50, currentY = 50;
    let animId;

    const move = (e) => {
      const rect = section.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width) * 100;
      targetY = ((e.clientY - rect.top) / rect.height) * 100;
    };

    function tick() {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      if (glowRef.current) {
        glowRef.current.style.background = `
          radial-gradient(800px circle at ${currentX}% ${currentY}%, rgba(15,81,50,0.10), transparent 45%),
          radial-gradient(500px circle at ${currentX + 5}% ${currentY - 5}%, rgba(46,139,87,0.06), transparent 50%),
          radial-gradient(300px circle at ${currentX - 3}% ${currentY + 3}%, rgba(60,179,113,0.04), transparent 55%)
        `;
      }
      animId = requestAnimationFrame(tick);
    }

    section.addEventListener("mousemove", move);
    tick();
    return () => { section.removeEventListener("mousemove", move); cancelAnimationFrame(animId); };
  }, []);

  return (
    <section ref={sectionRef} style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", position: "relative", overflow: "hidden", width: "100%" }}>
      {/* Mesh gradients — full bleed */}
      <div className="pf-mesh" style={{ width: "60vw", height: "60vw", maxWidth: 800, top: "-15%", right: "-5%", background: "radial-gradient(circle, rgba(15,81,50,0.10) 0%, transparent 65%)" }} />
      <div className="pf-mesh" style={{ width: "50vw", height: "50vw", maxWidth: 700, bottom: "0%", left: "-10%", background: "radial-gradient(circle, rgba(46,139,87,0.08) 0%, transparent 65%)", animationDelay: "-7s", animationDuration: "25s" }} />
      <div className="pf-mesh" style={{ width: "40vw", height: "40vw", maxWidth: 500, top: "25%", right: "25%", background: "radial-gradient(circle, rgba(60,179,113,0.06) 0%, transparent 65%)", animationDelay: "-13s", animationDuration: "18s" }} />
      <div className="pf-mesh" style={{ width: "35vw", height: "35vw", maxWidth: 400, top: "60%", left: "30%", background: "radial-gradient(circle, rgba(34,120,70,0.05) 0%, transparent 65%)", animationDelay: "-4s", animationDuration: "22s" }} />

      {/* Floating shapes — spread across full width */}
      {[
        { top: "8%",  right: "3%",  size: 110, br: 28, delay: 0, dur: 20 },
        { top: "55%", right: "8%",  size: 70,  br: 18, delay: 5, dur: 24 },
        { top: "22%", right: "35%", size: 45,  br: "50%", delay: 10, dur: 16 },
        { top: "72%", left: "2%",   size: 60,  br: 16, delay: 3, dur: 22 },
        { top: "12%", left: "12%",  size: 35,  br: "50%", delay: 7, dur: 18 },
        { top: "40%", left: "5%",   size: 85,  br: 22, delay: 12, dur: 26 },
        { top: "85%", right: "20%", size: 40,  br: "50%", delay: 9, dur: 15 },
      ].map((s, i) => (
        <div key={i} style={{
          position: "absolute", top: s.top, right: s.right, left: s.left,
          width: s.size, height: s.size, borderRadius: s.br,
          background: "rgba(15,81,50,0.02)", border: "1px solid rgba(15,81,50,0.04)",
          backdropFilter: "blur(8px)",
          animation: `pf-float ${s.dur}s ease-in-out ${s.delay}s infinite`,
          pointerEvents: "none",
        }} />
      ))}

      {/* Mouse-following multi-layer glow */}
      <div ref={glowRef} style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0, transition: "background 0.05s" }} />

      {/* Grid pattern — full bleed */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.25,
        backgroundImage: "linear-gradient(rgba(15,81,50,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(15,81,50,0.03) 1px, transparent 1px)",
        backgroundSize: "80px 80px",
      }} />

      {/* Content — centered with max-width */}
      <div style={{ position: "relative", zIndex: 1, maxWidth: 1200, margin: "0 auto", width: "100%", padding: "120px 40px 100px" }}>
        <div style={{
          opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(50px)",
          transition: "all 1.2s cubic-bezier(0.16,1,0.3,1) 0.1s",
        }}>
          <div style={{ fontFamily: mono, fontSize: 13, color: "#0F5132", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 28, display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 40, height: 1, background: "#0F5132", display: "inline-block" }} />
            Fullstack Developer
          </div>
          <h1 className="pf-hero-title" style={{ fontFamily: font, fontSize: "clamp(48px, 8vw, 80px)", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.04em", margin: 0 }}>
            <span className="pf-hero-name">김기주</span>
          </h1>
          <h2 style={{ fontFamily: mono, fontSize: "clamp(14px, 2vw, 18px)", fontWeight: 400, color: "#6B6B6B", margin: "16px 0 0", letterSpacing: "0.05em" }}>
            KIM KIJU — Hybrid App · NFC/BLE · Smart System
          </h2>
        </div>

        <div style={{
          opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(50px)",
          transition: "all 1.2s cubic-bezier(0.16,1,0.3,1) 0.4s", marginTop: 48, maxWidth: 580,
        }}>
          <p style={{ fontFamily: font, fontSize: 17, lineHeight: 1.85, color: "#6B6B6B" }}>
            <strong style={{ color: "#1A1A1A" }}>11년차 풀스택 개발자</strong>로,
            대학교·병원 대상 <strong style={{ color: "#1A1A1A" }}>출입통제 시스템</strong>과{" "}
            <strong style={{ color: "#1A1A1A" }}>스마트캠퍼스 솔루션</strong>을 전문으로 설계하고 구축합니다.
          </p>
          <p style={{ fontFamily: font, fontSize: 17, lineHeight: 1.85, color: "#6B6B6B", marginTop: 16 }}>
            20개 이상의 프로젝트를 수행하며 하이브리드앱 개발·배포부터
            NFC(HCE)·BLE 근거리 통신을 활용한 모바일 출입 제어까지,
            물리 보안과 IT의 교차점에서 일하고 있습니다.
          </p>
        </div>

        <div className="pf-stats" style={{
          opacity: loaded ? 1 : 0, transition: "opacity 1.2s ease 0.7s",
          marginTop: 56, display: "flex", gap: 48,
        }}>
          {[
            { num: "11+", label: "Years" }, { num: "20+", label: "Projects" },
            { num: "15+", label: "Clients" }, { num: "3", label: "PM/PL" },
          ].map((s, i) => <StatItem key={i} num={s.num} label={s.label} delay={i * 0.15} />)}
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: "absolute", bottom: -60, left: "50%", transform: "translateX(-50%)",
          opacity: loaded ? 1 : 0, transition: "opacity 1s ease 1.5s",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
        }}>
          <div style={{ fontFamily: mono, fontSize: 10, color: "#6B6B6B", letterSpacing: "0.15em", textTransform: "uppercase" }}>Scroll</div>
          <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, #0F5132, transparent)", animation: "pf-float 3s ease-in-out infinite" }} />
        </div>
      </div>
    </section>
  );
}

/* ─── SECTION TITLE ─── */
function SectionTitle({ label, title, subtitle }) {
  return (
    <Reveal>
      <div style={{ marginBottom: 64 }}>
        <div style={{ fontFamily: mono, fontSize: 12, color: "#0F5132", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12, display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ width: 30, height: 1, background: "#0F5132", display: "inline-block" }} />
          {label}
        </div>
        <h2 style={{ fontFamily: font, fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 800, color: "#1A1A1A", margin: 0, letterSpacing: "-0.03em" }}>{title}</h2>
        {subtitle && <p style={{ fontFamily: font, fontSize: 16, color: "#6B6B6B", marginTop: 12, maxWidth: 500 }}>{subtitle}</p>}
      </div>
    </Reveal>
  );
}

/* ─── WAVE DIVIDER ─── */
function WaveDivider({ flip }) {
  return (
    <div className="pf-divider" style={{ transform: flip ? "rotate(180deg)" : "none" }}>
      <svg viewBox="0 0 1200 60" preserveAspectRatio="none" fill="none">
        <path d="M0 60L50 52C100 44 200 28 300 22C400 16 500 20 600 28C700 36 800 48 900 50C1000 52 1100 44 1150 40L1200 36V0H0Z" fill="#F0EFEB" fillOpacity="0.5" />
      </svg>
    </div>
  );
}

/* ─── PROJECT CARD (3D TILT) ─── */
function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false);
  const cardRef = useRef(null);

  const handleMouse = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) scale3d(1.01,1.01,1.01)`;
  };
  const handleLeave = () => { if (cardRef.current) cardRef.current.style.transform = ""; };

  return (
    <Reveal delay={index * 0.15}>
      <div ref={cardRef} className="pf-card" role="button" tabIndex={0} aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setExpanded(!expanded); } }}
        onMouseMove={handleMouse} onMouseLeave={handleLeave}
        style={{
          background: "#fff", border: "1px solid rgba(224,222,216,0.6)", borderRadius: 16,
          padding: "40px 40px 32px", marginBottom: 28, cursor: "pointer",
          borderColor: expanded ? "#0F5132" : "rgba(224,222,216,0.6)",
          position: "relative", overflow: "hidden",
        }}>
        {/* Hover gradient overlay */}
        <div style={{
          position: "absolute", inset: 0, opacity: expanded ? 0.03 : 0,
          background: "linear-gradient(135deg, #0F5132, #2E8B57)", transition: "opacity 0.4s",
          pointerEvents: "none", borderRadius: 16,
        }} />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 16, position: "relative" }}>
          <div>
            <span style={{
              fontFamily: mono, fontSize: 11, color: "#0F5132", letterSpacing: "0.1em", textTransform: "uppercase",
              background: "rgba(15,81,50,0.06)", padding: "5px 14px", borderRadius: 6,
            }}>{project.category}</span>
            <h3 style={{ fontFamily: font, fontSize: 26, fontWeight: 700, color: "#1A1A1A", margin: "18px 0 6px", letterSpacing: "-0.02em" }}>{project.title}</h3>
            <div style={{ fontFamily: mono, fontSize: 13, color: "#6B6B6B" }}>{project.titleEn}</div>
          </div>
          <div style={{ textAlign: "right", minWidth: 130 }}>
            <div style={{ fontFamily: mono, fontSize: 13, color: "#6B6B6B" }}>{project.period}</div>
            <div style={{ fontFamily: mono, fontSize: 12, color: "#0F5132", background: "rgba(15,81,50,0.06)", padding: "4px 12px", borderRadius: 6, display: "inline-block", marginTop: 8 }}>{project.impact}</div>
          </div>
        </div>

        <p style={{ fontFamily: font, fontSize: 15, lineHeight: 1.75, color: "#6B6B6B", margin: "22px 0 0", position: "relative" }}>{project.description}</p>

        <div style={{ maxHeight: expanded ? 700 : 0, overflow: "hidden", transition: "max-height 0.6s cubic-bezier(0.16,1,0.3,1)" }}>
          <div style={{ paddingTop: 28, borderTop: "1px solid rgba(224,222,216,0.5)", marginTop: 28 }}>
            <div className="pf-detail-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36 }}>
              <div>
                <div style={{ fontFamily: mono, fontSize: 11, color: "#6B6B6B", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>주요 성과</div>
                {project.highlights.map((h, i) => (
                  <div key={i} style={{ fontFamily: font, fontSize: 14, lineHeight: 1.7, color: "#1A1A1A", marginBottom: 10, paddingLeft: 20, position: "relative" }}>
                    <span style={{ position: "absolute", left: 0, color: "#0F5132", fontWeight: 700 }}>—</span>{h}
                  </div>
                ))}
              </div>
              <div>
                <div style={{ fontFamily: mono, fontSize: 11, color: "#6B6B6B", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>도입 기관</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 28 }}>
                  {project.clients.map((c, i) => (
                    <span key={i} style={{ fontFamily: font, fontSize: 13, color: "#1A1A1A", background: "#F5F0E8", padding: "5px 12px", borderRadius: 6 }}>{c}</span>
                  ))}
                </div>
                <div style={{ fontFamily: mono, fontSize: 11, color: "#6B6B6B", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 16 }}>기술 스택</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {project.tech.map((t, i) => (
                    <span key={i} className="pf-skill-tag" style={{ fontFamily: mono, fontSize: 12, color: "#0F5132", border: "1px solid rgba(15,81,50,0.2)", padding: "4px 10px", borderRadius: 6, background: "rgba(15,81,50,0.03)" }}>{t}</span>
                  ))}
                </div>
                <div style={{ marginTop: 24, display: "flex", gap: 20, alignItems: "center" }}>
                  <span style={{ fontFamily: mono, fontSize: 11, color: "#6B6B6B", letterSpacing: "0.06em", textTransform: "uppercase" }}>역할</span>
                  <span style={{ fontFamily: font, fontSize: 14, color: "#1A1A1A" }}>{project.role}</span>
                  <span style={{ fontFamily: mono, fontSize: 12, color: "#6B6B6B" }}>팀 {project.teamSize}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{
          fontFamily: mono, fontSize: 12, color: "#6B6B6B", marginTop: 20, textAlign: "center",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8, position: "relative",
        }}>
          <span style={{ transform: expanded ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.4s", display: "inline-block" }}>↓</span>
          {expanded ? "접기" : "상세 보기"}
        </div>
      </div>
    </Reveal>
  );
}

/* ─── CAREER TIMELINE ─── */
function CareerTimeline() {
  return (
    <div>
      {CAREER.map((c, i) => (
        <Reveal key={i} type="left" delay={i * 0.12}>
          <div style={{ display: "flex", gap: 32, marginBottom: 44, position: "relative" }}>
            <div style={{ width: 24, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 6 }}>
              <div className={c.active ? "pf-pulse" : ""} style={{
                width: c.active ? 14 : 10, height: c.active ? 14 : 10, borderRadius: "50%", flexShrink: 0,
                background: c.active ? "#0F5132" : "#E0DED8",
              }} />
              {i < CAREER.length - 1 && <div style={{ width: 1, flex: 1, background: "linear-gradient(to bottom, #E0DED8, transparent)", marginTop: 10 }} />}
            </div>
            <div style={{
              flex: 1, background: "#fff", border: "1px solid rgba(224,222,216,0.4)",
              borderRadius: 14, padding: "28px 32px",
              transition: "border-color 0.3s, box-shadow 0.3s",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(15,81,50,0.2)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(15,81,50,0.06)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(224,222,216,0.4)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                <h4 style={{ fontFamily: font, fontSize: 20, fontWeight: 700, color: "#1A1A1A", margin: 0 }}>{c.company}</h4>
                {c.active && (
                  <span style={{
                    fontFamily: mono, fontSize: 10, color: "#fff",
                    background: "linear-gradient(135deg, #0F5132, #2E8B57)",
                    padding: "3px 10px", borderRadius: 4, letterSpacing: "0.05em",
                  }}>재직중</span>
                )}
              </div>
              <div style={{ fontFamily: mono, fontSize: 13, color: "#6B6B6B", marginTop: 8 }}>{c.period} · {c.duration} · {c.role}</div>
              <p style={{ fontFamily: font, fontSize: 14, lineHeight: 1.7, color: "#6B6B6B", margin: "14px 0 0" }}>{c.desc}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/* ─── SKILLS ─── */
function SkillsSection() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
      {Object.entries(SKILLS).map(([cat, items], i) => (
        <Reveal key={cat} type="scale" delay={i * 0.1}>
          <div style={{
            background: "#fff", border: "1px solid rgba(224,222,216,0.4)", borderRadius: 14,
            padding: 28, position: "relative", overflow: "hidden",
            transition: "border-color 0.3s, box-shadow 0.3s",
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(15,81,50,0.2)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(15,81,50,0.06)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(224,222,216,0.4)"; e.currentTarget.style.boxShadow = "none"; }}
          >
            <div style={{
              position: "absolute", top: -30, right: -30, width: 100, height: 100, borderRadius: "50%",
              background: "radial-gradient(circle, rgba(15,81,50,0.04) 0%, transparent 70%)", pointerEvents: "none",
            }} />
            <div style={{ fontFamily: mono, fontSize: 12, color: "#0F5132", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 18, fontWeight: 600 }}>{cat}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {items.map(s => (
                <span key={s} className="pf-skill-tag" style={{
                  fontFamily: font, fontSize: 13, color: "#1A1A1A", background: "#F5F0E8",
                  padding: "6px 14px", borderRadius: 8,
                }}>{s}</span>
              ))}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/* ─── MAGNETIC BUTTON ─── */
function MagneticButton({ children, href }) {
  const ref = useRef(null);
  const handleMove = (e) => {
    const btn = ref.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  };
  const handleLeave = () => { if (ref.current) ref.current.style.transform = ""; };

  return (
    <a ref={ref} href={href} className="pf-magnetic" onMouseMove={handleMove} onMouseLeave={handleLeave}
      style={{
        fontFamily: mono, fontSize: 16, color: "#fff", textDecoration: "none",
        padding: "18px 48px", borderRadius: 12, display: "inline-block",
        background: "linear-gradient(135deg, #0F5132, #1a7a50)",
        boxShadow: "0 8px 32px rgba(15,81,50,0.25)",
      }}>
      {children}
    </a>
  );
}

/* ─── MAIN ─── */
export default function Portfolio() {
  useGlobalStyles();
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const fn = () => {
      const sections = ["about", "projects", "career", "skills", "contact"];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 200) { setActiveSection(id); break; }
      }
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <div className="pf-root" style={{ background: "#FAFAF8", minHeight: "100vh", fontFamily: font }}>
      <ScrollProgress />
      <div className="pf-grain" />
      <Nav active={activeSection} />
      <Hero />

      <WaveDivider />

      {/* About */}
      <section id="about" style={{ padding: "120px 40px", maxWidth: 1200, margin: "0 auto" }}>
        <SectionTitle label="01 — About" title="소개" subtitle="끊임없이 배우고, 안정적인 시스템을 만듭니다." />
        <Reveal>
          <div className="pf-about-grid" style={{
            background: "#fff", border: "1px solid rgba(224,222,216,0.4)", borderRadius: 16,
            padding: 48, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48,
          }}>
            <div>
              <p style={{ fontFamily: font, fontSize: 15, lineHeight: 1.9, color: "#6B6B6B" }}>
                2014년부터 개발을 시작하여 <strong style={{ color: "#1A1A1A" }}>금융, 교육, 의료</strong> 분야의 다양한 프로젝트를 수행했습니다.
                현재는 (주)싸이버원에서 <strong style={{ color: "#1A1A1A" }}>출입통제 시스템</strong>과 <strong style={{ color: "#1A1A1A" }}>스마트캠퍼스 솔루션</strong>을 개발하고 있습니다.
              </p>
              <p style={{ fontFamily: font, fontSize: 15, lineHeight: 1.9, color: "#6B6B6B", marginTop: 20 }}>
                백엔드(Java/Spring)부터 프론트엔드(VueJS), <strong style={{ color: "#1A1A1A" }}>하이브리드 모바일 앱 개발 및 스토어 배포</strong>(Android/iOS)까지 풀스택 역량을 갖추고 있습니다.
                특히 <strong style={{ color: "#1A1A1A" }}>Android NFC(HCE), iOS BLE 통신</strong>을 활용한 모바일 출입 제어 기술에 강점을 보유하고 있으며, PM/PL로서 프로젝트 리드 경험도 있습니다.
              </p>
            </div>
            <div>
              <div style={{ fontFamily: mono, fontSize: 11, color: "#6B6B6B", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 20 }}>전문 도메인</div>
              {["출입통제 시스템 (Access Control)", "모바일 출입 제어 (NFC HCE / BLE)", "하이브리드앱 개발 및 배포", "스마트캠퍼스 (Smart Campus)", "카드/태그 발급 시스템", "프로젝트 매니지먼트"].map((d, i) => (
                <div key={i} style={{
                  fontFamily: font, fontSize: 14, color: "#1A1A1A", padding: "13px 0",
                  borderBottom: i < 5 ? "1px solid rgba(224,222,216,0.4)" : "none",
                  display: "flex", alignItems: "center", gap: 12,
                  opacity: 0, animation: `pf-fade-in 0.5s ease ${i * 0.08}s forwards`,
                }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#0F5132", flexShrink: 0 }} />
                  {d}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <WaveDivider flip />

      {/* Projects */}
      <section id="projects" style={{ padding: "120px 40px", maxWidth: 1200, margin: "0 auto", background: "linear-gradient(180deg, rgba(240,239,235,0.3) 0%, transparent 100%)" }}>
        <SectionTitle label="02 — Featured Projects" title="주요 프로젝트" subtitle="기획부터 배포까지 직접 설계하고 구축한 핵심 프로젝트입니다." />
        {PROJECTS.map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
        <Reveal delay={0.3}>
          <div style={{
            fontFamily: mono, fontSize: 14, color: "#6B6B6B", textAlign: "center",
            padding: "32px 0", borderTop: "1px solid rgba(224,222,216,0.5)", marginTop: 20,
          }}>
            이 외에도 동의대학교, 협성대학교, 대전 오월드, 금융투자협회 등{" "}
            <strong style={{ color: "#1A1A1A" }}>20개 이상의 프로젝트</strong>를 수행했습니다.
          </div>
        </Reveal>
      </section>

      <WaveDivider />

      {/* Career */}
      <section id="career" style={{ padding: "120px 40px", maxWidth: 1200, margin: "0 auto" }}>
        <SectionTitle label="03 — Career" title="경력" subtitle="10년 이상의 현장 경험." />
        <CareerTimeline />
      </section>

      {/* Skills */}
      <section id="skills" style={{ padding: "120px 40px", maxWidth: 1200, margin: "0 auto", background: "linear-gradient(180deg, rgba(240,239,235,0.3) 0%, transparent 100%)" }}>
        <SectionTitle label="04 — Skills" title="기술 스택" subtitle="프로젝트에서 실전으로 검증된 기술입니다." />
        <SkillsSection />
      </section>

      {/* Contact */}
      <section id="contact" style={{ padding: "120px 40px 140px", maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
        <Reveal>
          <div style={{ fontFamily: mono, fontSize: 12, color: "#0F5132", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>05 — Contact</div>
          <h2 style={{ fontFamily: font, fontSize: "clamp(28px,4vw,40px)", fontWeight: 800, color: "#1A1A1A", margin: "0 0 16px", letterSpacing: "-0.03em" }}>함께 일해보고 싶으신가요?</h2>
          <p style={{ fontFamily: font, fontSize: 16, color: "#6B6B6B", margin: "0 0 44px" }}>새로운 기회에 대한 이야기를 나누고 싶습니다.</p>
          <MagneticButton href="mailto:kijustyle@gmail.com">kijustyle@gmail.com</MagneticButton>
        </Reveal>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid rgba(224,222,216,0.5)", padding: "28px 40px", textAlign: "center" }}>
        <span style={{ fontFamily: mono, fontSize: 11, color: "#6B6B6B", letterSpacing: "0.05em" }}>
          © {new Date().getFullYear()} Kim Kiju. All rights reserved.
        </span>
      </footer>
    </div>
  );
}
