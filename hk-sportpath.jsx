import { useState, useEffect, useRef } from "react";

// ─── Google Fonts ────────────────────────────────────────────────────────────
const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href = "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap";
document.head.appendChild(fontLink);

// ─── Tailwind CDN ─────────────────────────────────────────────────────────────
if (!document.querySelector('script[src*="tailwindcss"]')) {
  const tw = document.createElement("script");
  tw.src = "https://cdn.tailwindcss.com";
  document.head.appendChild(tw);
}

// ─── Global styles ────────────────────────────────────────────────────────────
const globalStyle = document.createElement("style");
globalStyle.textContent = `
  :root {
    --jade: #0a7c5c; --jade-l: #12a87c; --jade-xl: #e6f7f2;
    --navy: #0d1f3c; --navy-l: #1a3260;
    --amber: #f59e0b; --amber-l: #fef3c7;
    --coral: #ef4444; --slate: #64748b;
    --bg: #f8fafb; --card: #ffffff;
    --font-display: 'DM Serif Display', serif;
    --font-body: 'Plus Jakarta Sans', sans-serif;
  }
  * { font-family: var(--font-body); box-sizing: border-box; }
  h1,h2,h3 { font-family: var(--font-display); }
  body { background: var(--bg); margin:0; }
  .fade-in { animation: fadeIn .35s ease both; }
  .slide-up { animation: slideUp .4s cubic-bezier(.22,1,.36,1) both; }
  @keyframes fadeIn { from{opacity:0} to{opacity:1} }
  @keyframes slideUp { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
  .ring-jade { outline: 2px solid var(--jade); }
  .btn-jade { background:var(--jade);color:#fff;border:none;cursor:pointer;transition:background .2s,transform .15s; }
  .btn-jade:hover { background:var(--jade-l);transform:translateY(-1px); }
  .btn-outline { border:1.5px solid var(--jade);color:var(--jade);background:transparent;cursor:pointer;transition:all .2s; }
  .btn-outline:hover { background:var(--jade-xl); }
  .card { background:#fff;border-radius:16px;box-shadow:0 2px 16px rgba(0,0,0,.07); }
  .badge { display:inline-flex;align-items:center;padding:3px 10px;border-radius:99px;font-size:12px;font-weight:600; }
  .progress-bar { height:8px;border-radius:99px;background:#e2e8f0; }
  .progress-fill { height:8px;border-radius:99px;background:var(--jade); }
  .stat-card { background:#fff;border-radius:14px;padding:20px;box-shadow:0 2px 12px rgba(0,0,0,.06);transition:transform .2s,box-shadow .2s; }
  .stat-card:hover { transform:translateY(-3px);box-shadow:0 6px 24px rgba(0,0,0,.11); }
  .nav-item { display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:10px;cursor:pointer;font-weight:500;font-size:14px;color:#475569;transition:all .2s; }
  .nav-item:hover,.nav-item.active { background:var(--jade-xl);color:var(--jade); }
  .nav-item.active { font-weight:700; }
  .role-card { border-radius:16px;padding:24px;cursor:pointer;border:2px solid transparent;transition:all .25s; }
  .role-card:hover { transform:translateY(-4px);box-shadow:0 8px 28px rgba(0,0,0,.13); }
  .role-card.selected { border-color:var(--jade);box-shadow:0 0 0 3px rgba(10,124,92,.15); }
  .assessment-box { border-radius:12px;padding:18px;border:1.5px solid #e2e8f0;transition:border .2s; }
  .assessment-box:hover { border-color:var(--jade); }
  ::-webkit-scrollbar{width:5px} ::-webkit-scrollbar-track{background:#f1f1f1} ::-webkit-scrollbar-thumb{background:var(--jade);border-radius:4px}
  .pulse { animation: pulse 2s infinite; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.6} }
  .tab-btn { padding:8px 18px;border-radius:8px;font-weight:600;font-size:13px;cursor:pointer;border:none;transition:all .2s; }
  .tab-btn.active { background:var(--jade);color:#fff; }
  .tab-btn:not(.active) { background:#f1f5f9;color:#475569; }
  .tab-btn:not(.active):hover { background:#e2e8f0; }
`;
document.head.appendChild(globalStyle);

// ═══════════════════════════════════════════════════════════════════════════════
// DUMMY DATA
// ═══════════════════════════════════════════════════════════════════════════════
const SCHOOLS = [
  { id: 1, name: "Pui Ching Middle School", district: "Kowloon City", type: "Secondary" },
  { id: 2, name: "St. Paul's Co-educational College", district: "Central & Western", type: "Secondary" },
  { id: 3, name: "CCC Kei Yuen College", district: "Sha Tin", type: "Secondary" },
];

const STUDENTS = [
  { id: 1, name: "Chan Siu-Ming", age: 12, class: "F1A", school_id: 1, gender: "M", fms_score: 72, participation_days: 4, wellness: 85, sport_focus: ["Swimming", "Basketball"], stage: "Foundation" },
  { id: 2, name: "Lee Hei-Ting", age: 14, class: "F3B", school_id: 1, gender: "F", fms_score: 88, participation_days: 6, wellness: 78, sport_focus: ["Athletics", "Badminton"], stage: "Talent" },
  { id: 3, name: "Wong Ka-Lok", age: 13, class: "F2C", school_id: 1, gender: "M", fms_score: 55, participation_days: 2, wellness: 62, sport_focus: ["Football"], stage: "Foundation" },
  { id: 4, name: "Lam Tsz-Kei", age: 15, class: "F4A", school_id: 2, gender: "F", fms_score: 91, participation_days: 7, wellness: 90, sport_focus: ["Gymnastics", "Swimming"], stage: "Elite" },
  { id: 5, name: "Ng Kin-Fung", age: 12, class: "F1B", school_id: 2, gender: "M", fms_score: 65, participation_days: 3, wellness: 70, sport_focus: ["Table Tennis"], stage: "Foundation" },
  { id: 6, name: "Cheung Wan-Yee", age: 16, class: "F5B", school_id: 3, gender: "F", fms_score: 79, participation_days: 5, wellness: 83, sport_focus: ["Volleyball", "Athletics"], stage: "Talent" },
  { id: 7, name: "Ho Man-Kit", age: 13, class: "F2A", school_id: 3, gender: "M", fms_score: 60, participation_days: 2, wellness: 55, sport_focus: ["Football"], stage: "Foundation" },
  { id: 8, name: "Yip Sze-Wai", age: 14, class: "F3A", school_id: 1, gender: "F", fms_score: 83, participation_days: 5, wellness: 80, sport_focus: ["Badminton", "Table Tennis"], stage: "Talent" },
];

const FMS_SKILLS = [
  { id: "run", label: "Running", category: "Locomotor", max: 12 },
  { id: "leap", label: "Leaping", category: "Locomotor", max: 8 },
  { id: "hop", label: "Hopping", category: "Locomotor", max: 10 },
  { id: "gallop", label: "Galloping", category: "Locomotor", max: 8 },
  { id: "slide", label: "Sliding", category: "Locomotor", max: 8 },
  { id: "jump", label: "Horizontal Jump", category: "Locomotor", max: 10 },
  { id: "throw", label: "Overhand Throw", category: "Object Control", max: 12 },
  { id: "catch", label: "Catching", category: "Object Control", max: 8 },
  { id: "kick", label: "Kicking", category: "Object Control", max: 8 },
  { id: "dribble", label: "Dribbling", category: "Object Control", max: 8 },
  { id: "strike", label: "Striking", category: "Object Control", max: 10 },
];

const SPORTS_CATALOG = [
  { id: "swimming", name: "Swimming", icon: "🏊", skills: ["run", "jump", "leap"], strength: "Aerobic", districts: ["Tuen Mun", "Sha Tin", "Kowloon City"] },
  { id: "athletics", name: "Athletics", icon: "🏃", skills: ["run", "leap", "hop", "jump"], strength: "Speed/Power", districts: ["Sha Tin", "Central & Western"] },
  { id: "basketball", name: "Basketball", icon: "🏀", skills: ["run", "jump", "dribble", "catch", "throw"], strength: "Agility", districts: ["Kowloon City", "Sha Tin", "Sham Shui Po"] },
  { id: "badminton", name: "Badminton", icon: "🏸", skills: ["run", "leap", "strike"], strength: "Reaction", districts: ["Kwun Tong", "Wong Tai Sin", "Eastern"] },
  { id: "football", name: "Football", icon: "⚽", skills: ["run", "kick", "leap", "hop"], strength: "Endurance", districts: ["Yuen Long", "Tuen Mun", "Sha Tin"] },
  { id: "gymnastics", name: "Gymnastics", icon: "🤸", skills: ["run", "leap", "hop", "gallop", "jump"], strength: "Flexibility", districts: ["Central & Western", "Wan Chai"] },
  { id: "volleyball", name: "Volleyball", icon: "🏐", skills: ["jump", "strike", "catch"], strength: "Power", districts: ["Sha Tin", "Kowloon City"] },
  { id: "table_tennis", name: "Table Tennis", icon: "🏓", skills: ["strike", "run"], strength: "Reaction", districts: ["All Districts"] },
  { id: "cycling", name: "Cycling", icon: "🚴", skills: ["jump", "run"], strength: "Aerobic", districts: ["Tuen Mun", "Sha Tin"] },
  { id: "fencing", name: "Fencing", icon: "🤺", skills: ["run", "leap"], strength: "Agility", districts: ["Wan Chai", "Sha Tin"] },
];

const FACILITIES = [
  { id: 1, name: "Sha Tin Sports Centre", district: "Sha Tin", sports: ["Swimming", "Badminton", "Basketball"], type: "LCSD", available: true, address: "1 Yuen Wo Rd, Sha Tin" },
  { id: 2, name: "Kowloon Park Sports Centre", district: "Yau Tsim Mong", sports: ["Swimming", "Football", "Athletics"], type: "LCSD", available: true, address: "22 Austin Rd, Tsim Sha Tsui" },
  { id: 3, name: "Tuen Mun Sports Centre", district: "Tuen Mun", sports: ["Cycling", "Swimming", "Football"], type: "LCSD", available: false, address: "3 Tuen Hi Rd, Tuen Mun" },
  { id: 4, name: "HKSI — Hong Kong Sports Institute", district: "Sha Tin", sports: ["Athletics", "Fencing", "Gymnastics", "Swimming"], type: "Elite", available: true, address: "25 Yuen Wo Rd, Sha Tin" },
  { id: 5, name: "Victoria Park Sports Ground", district: "Eastern", sports: ["Athletics", "Badminton", "Football"], type: "LCSD", available: true, address: "Causeway Bay, Hong Kong" },
  { id: 6, name: "Kwun Tong Recreation Ground", district: "Kwun Tong", sports: ["Football", "Basketball", "Badminton"], type: "LCSD", available: true, address: "Kwun Tong, Kowloon" },
];

const EVENTS = [
  { id: 1, title: "Inter-School Athletics Championships", sport: "Athletics", date: "2025-05-10", district: "Sha Tin", level: "Inter-School", spots: 120, registered: 87, icon: "🏃" },
  { id: 2, title: "HK Youth Swimming Gala", sport: "Swimming", date: "2025-05-18", district: "Kowloon City", level: "District", spots: 80, registered: 64, icon: "🏊" },
  { id: 3, title: "Junior Badminton Open", sport: "Badminton", date: "2025-06-02", district: "Kwun Tong", level: "Open", spots: 64, registered: 41, icon: "🏸" },
  { id: 4, title: "Football 5-a-Side Festival", sport: "Football", date: "2025-06-14", district: "Yuen Long", level: "Community", spots: 200, registered: 120, icon: "⚽" },
  { id: 5, title: "LCSD Family Sports Day", sport: "Multi-sport", date: "2025-05-25", district: "All Districts", level: "Community", spots: 500, registered: 312, icon: "🏅" },
  { id: 6, title: "Pui Ching Mini-Olympics", sport: "Multi-sport", date: "2025-06-07", district: "Kowloon City", level: "School", spots: 300, registered: 180, icon: "🥇" },
];

const EDUCATION_RESOURCES = [
  { id: 1, title: "Understanding the FTEM Development Model", category: "Development", target: ["coach", "teacher"], read: "8 min", icon: "📊" },
  { id: 2, title: "Why Early Specialisation Hurts Young Athletes", category: "Research", target: ["parent", "coach"], read: "6 min", icon: "⚠️" },
  { id: 3, title: "Nutrition Guide for Active School Children", category: "Nutrition", target: ["parent", "student"], read: "5 min", icon: "🥗" },
  { id: 4, title: "Recognising Overtraining: Signs Every Parent Should Know", category: "Wellness", target: ["parent"], read: "4 min", icon: "🩺" },
  { id: 5, title: "Designing Age-Appropriate Strength & Conditioning", category: "Coaching", target: ["coach", "teacher"], read: "10 min", icon: "💪" },
  { id: 6, title: "The TGMD-2 Assessment: A Teacher's Guide", category: "Assessment", target: ["teacher", "coach"], read: "12 min", icon: "📋" },
  { id: 7, title: "Hong Kong's Sports Pathway: From School to HKSI", category: "Pathway", target: ["parent", "student"], read: "7 min", icon: "🗺️" },
  { id: 8, title: "Managing Training Load During Exam Season", category: "Wellness", target: ["student", "parent", "coach"], read: "5 min", icon: "📚" },
];

const PARTICIPATION_LOG = [
  { date: "Mon", minutes: 45, sport: "Swimming", intensity: "Moderate" },
  { date: "Tue", minutes: 0, sport: null, intensity: null },
  { date: "Wed", minutes: 60, sport: "Basketball", intensity: "High" },
  { date: "Thu", minutes: 30, sport: "Running", intensity: "Low" },
  { date: "Fri", minutes: 75, sport: "Swimming", intensity: "High" },
  { date: "Sat", minutes: 90, sport: "Basketball", intensity: "High" },
  { date: "Sun", minutes: 20, sport: "Running", intensity: "Low" },
];

const WELLNESS_HISTORY = [
  { week: "W1", load: 65, fatigue: 30, mood: 80 },
  { week: "W2", load: 75, fatigue: 45, mood: 75 },
  { week: "W3", load: 90, fatigue: 70, mood: 55 },
  { week: "W4", load: 70, fatigue: 40, mood: 78 },
];

// ═══════════════════════════════════════════════════════════════════════════════
// ICONS
// ═══════════════════════════════════════════════════════════════════════════════
const Icon = ({ name, size = 18, color = "currentColor" }) => {
  const icons = {
    home: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    users: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>,
    clipboard: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>,
    activity: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
    star: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    calendar: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    heart: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>,
    book: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>,
    map: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>,
    trophy: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><polyline points="8 21 12 21 16 21"/><line x1="12" y1="17" x2="12" y2="21"/><path d="M7 4H17L19 9C19 12.3137 15.866 15 12 15C8.13401 15 5 12.3137 5 9L7 4Z"/><path d="M5 9H3C3 12 5 14 7 14"/><path d="M19 9H21C21 12 19 14 17 14"/></svg>,
    chart: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    alert: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
    check: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>,
    chevronRight: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>,
    logout: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
    plus: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    settings: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>,
    shield: <svg width={size} height={size} fill="none" stroke={color} strokeWidth="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  };
  return icons[name] || null;
};

// ═══════════════════════════════════════════════════════════════════════════════
// SMALL COMPONENTS
// ═══════════════════════════════════════════════════════════════════════════════
const Ring = ({ pct, size = 80, color = "#0a7c5c", label }) => {
  const r = (size - 12) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#e2e8f0" strokeWidth="10"/>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="10"
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
          transform={`rotate(-90 ${size/2} ${size/2})`}/>
      </svg>
      <div style={{ position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center" }}>
        <span style={{ fontSize: size > 90 ? 20 : 15, fontWeight:800, color }}>{pct}%</span>
        {label && <span style={{ fontSize:10, color:"#94a3b8", marginTop:1 }}>{label}</span>}
      </div>
    </div>
  );
};

const BarChart = ({ data, height = 80 }) => {
  const max = Math.max(...data.map(d => d.minutes));
  return (
    <div style={{ display:"flex", alignItems:"flex-end", gap:6, height }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
          <div style={{ width:"100%", height: max > 0 ? `${(d.minutes / max) * (height - 20)}px` : "4px",
            background: d.minutes > 0 ? "var(--jade)" : "#e2e8f0",
            borderRadius:"4px 4px 0 0", minHeight:4, transition:"height .4s" }}/>
          <span style={{ fontSize:10, color:"#94a3b8", fontWeight:600 }}>{d.date}</span>
        </div>
      ))}
    </div>
  );
};

const WellnessBar = ({ label, value, color }) => (
  <div style={{ marginBottom:10 }}>
    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
      <span style={{ fontSize:13, fontWeight:600, color:"#334155" }}>{label}</span>
      <span style={{ fontSize:13, fontWeight:700, color }}>{value}%</span>
    </div>
    <div className="progress-bar">
      <div className="progress-fill" style={{ width:`${value}%`, background:color }}/>
    </div>
  </div>
);

const Badge = ({ text, color = "var(--jade)", bg = "var(--jade-xl)" }) => (
  <span className="badge" style={{ background:bg, color }}>{text}</span>
);

const Alert = ({ type, message }) => {
  const styles = {
    warning: { bg:"#fff7ed", border:"#fed7aa", color:"#c2410c", icon:"⚠️" },
    success: { bg:"var(--jade-xl)", border:"#a7f3d0", color:"var(--jade)", icon:"✅" },
    info: { bg:"#eff6ff", border:"#bfdbfe", color:"#1d4ed8", icon:"ℹ️" },
    danger: { bg:"#fef2f2", border:"#fecaca", color:"#dc2626", icon:"🚨" },
  };
  const s = styles[type] || styles.info;
  return (
    <div style={{ background:s.bg, border:`1px solid ${s.border}`, borderRadius:10, padding:"12px 16px",
      display:"flex", gap:10, alignItems:"flex-start" }}>
      <span>{s.icon}</span>
      <span style={{ fontSize:13, color:s.color, fontWeight:500 }}>{message}</span>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// PAGES
// ═══════════════════════════════════════════════════════════════════════════════

// ── HOME PAGE ─────────────────────────────────────────────────────────────────
const HomePage = ({ onLogin }) => {
  const roles = [
    { role:"student", label:"Student", icon:"🎒", desc:"Track your movement skills and find your sport" },
    { role:"parent", label:"Parent", icon:"👨‍👩‍👧", desc:"Monitor your child's progress and find events" },
    { role:"teacher", label:"PE Teacher", icon:"🏫", desc:"Assess classes and manage development plans" },
    { role:"coach", label:"Coach", icon:"📋", desc:"Monitor squad wellness and training load" },
    { role:"admin", label:"Admin", icon:"🛡️", desc:"School and district-level oversight" },
  ];
  return (
    <div className="fade-in" style={{ minHeight:"100vh" }}>
      {/* Hero */}
      <div style={{ background:`linear-gradient(135deg, #0d1f3c 0%, #0a7c5c 100%)`, padding:"70px 40px 80px", textAlign:"center", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute",inset:0,opacity:.06,backgroundImage:"radial-gradient(circle at 30% 20%, #fff 1px, transparent 1px), radial-gradient(circle at 70% 80%, #fff 1px, transparent 1px)",backgroundSize:"60px 60px" }}/>
        <div style={{ position:"relative" }}>
          <div style={{ display:"inline-flex",alignItems:"center",gap:8,background:"rgba(255,255,255,.1)",borderRadius:99,padding:"6px 16px",marginBottom:24 }}>
            <span style={{ fontSize:20 }}>🇭🇰</span>
            <span style={{ color:"#4db6c8",fontWeight:700,fontSize:13,letterSpacing:.5 }}>HONG KONG SPORT DEVELOPMENT</span>
          </div>
          <h1 style={{ color:"#fff",fontSize:"clamp(36px,6vw,62px)",margin:"0 0 16px",lineHeight:1.1 }}>
            Every Child's Path<br/><em style={{ color:"#4db6c8" }}>to Sport</em>
          </h1>
          <p style={{ color:"rgba(255,255,255,.75)",fontSize:18,maxWidth:520,margin:"0 auto 40px",lineHeight:1.7 }}>
            HK SportPath connects students, parents, teachers, coaches and community programmes — building a fairer, wider athlete development pipeline across all 18 districts.
          </p>
          <div style={{ display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap" }}>
            <button className="btn-jade" onClick={onLogin} style={{ padding:"14px 32px",borderRadius:10,fontWeight:700,fontSize:16,fontFamily:"var(--font-body)" }}>
              Get Started →
            </button>
            <button className="btn-outline" style={{ padding:"14px 32px",borderRadius:10,fontWeight:700,fontSize:16,border:"2px solid rgba(255,255,255,.4)",color:"#fff",background:"transparent",cursor:"pointer" }}>
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div style={{ background:"#fff",padding:"28px 40px",boxShadow:"0 2px 16px rgba(0,0,0,.06)" }}>
        <div style={{ maxWidth:900,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:24 }}>
          {[["18","Districts Covered"],["2,400+","Students Tracked"],["48","Schools Onboarded"],["11","Core Modules"]].map(([n,l]) => (
            <div key={l} style={{ textAlign:"center" }}>
              <div style={{ fontSize:32,fontWeight:800,color:"var(--jade)",fontFamily:"var(--font-display)" }}>{n}</div>
              <div style={{ fontSize:13,color:"#64748b",fontWeight:500 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div style={{ maxWidth:1000,margin:"60px auto",padding:"0 24px" }}>
        <h2 style={{ textAlign:"center",fontSize:32,color:"var(--navy)",marginBottom:8 }}>Built for Every Role</h2>
        <p style={{ textAlign:"center",color:"#64748b",marginBottom:40 }}>Click a role to explore or sign in</p>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))",gap:16 }}>
          {roles.map(r => (
            <div key={r.role} className="role-card" onClick={() => onLogin(r.role)}
              style={{ background:"#fff",textAlign:"center",boxShadow:"0 2px 12px rgba(0,0,0,.07)" }}>
              <div style={{ fontSize:36,marginBottom:12 }}>{r.icon}</div>
              <div style={{ fontWeight:700,fontSize:15,color:"var(--navy)",marginBottom:6 }}>{r.label}</div>
              <div style={{ fontSize:12.5,color:"#64748b",lineHeight:1.5 }}>{r.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Feature highlights */}
      <div style={{ background:"var(--navy)",padding:"60px 24px",marginTop:20 }}>
        <div style={{ maxWidth:900,margin:"0 auto" }}>
          <h2 style={{ color:"#fff",textAlign:"center",marginBottom:40,fontSize:30 }}>10 Modules. One Platform.</h2>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",gap:20 }}>
            {[
              { icon:"📐", title:"FMS Assessment", desc:"TGMD-2 based motor skill screening for every student" },
              { icon:"📅", title:"Participation Tracker", desc:"Daily activity logging with WHO guideline benchmarks" },
              { icon:"🎯", title:"Sport Matching", desc:"AI-informed recommendations based on movement profile" },
              { icon:"🗓️", title:"Development Planner", desc:"Multi-sport pathways aligned to FTEM model" },
              { icon:"❤️", title:"Wellness Monitor", desc:"Training load + overtraining risk alerts" },
              { icon:"📚", title:"Education Hub", desc:"Research-backed resources for parents, teachers, coaches" },
              { icon:"🗺️", title:"Facility Finder", desc:"All 18 districts — LCSD centres, pools, courts" },
              { icon:"🏅", title:"Event Gateway", desc:"From viewing to registering to participating" },
            ].map(f => (
              <div key={f.title} style={{ background:"rgba(255,255,255,.07)",borderRadius:14,padding:20,border:"1px solid rgba(255,255,255,.1)" }}>
                <div style={{ fontSize:28,marginBottom:10 }}>{f.icon}</div>
                <div style={{ color:"#e2e8f0",fontWeight:700,fontSize:14,marginBottom:6 }}>{f.title}</div>
                <div style={{ color:"rgba(255,255,255,.55)",fontSize:13,lineHeight:1.5 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ── LOGIN / ROLE SELECT ───────────────────────────────────────────────────────
const LoginPage = ({ onLogin }) => {
  const [selected, setSelected] = useState(null);
  const [step, setStep] = useState(1);
  const roles = [
    { role:"student", label:"Student", icon:"🎒", color:"#0a7c5c", desc:"Access your personal dashboard, FMS scores and sport recommendations" },
    { role:"parent", label:"Parent / Guardian", icon:"👨‍👩‍👧", color:"#7c3aed", desc:"Monitor your child's development and discover local opportunities" },
    { role:"teacher", label:"PE Teacher", icon:"🏫", color:"#d97706", desc:"Assess whole classes, track participation and flag overload risks" },
    { role:"coach", label:"Coach", icon:"📋", color:"#dc2626", desc:"Manage your squad's wellness, load and multi-sport planning" },
    { role:"admin", label:"Admin", icon:"🛡️", color:"#0369a1", desc:"School and district-level analytics and programme management" },
  ];
  const selectedRole = roles.find(r => r.role === selected);

  if (step === 2 && selected) {
    return (
      <div className="slide-up" style={{ minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"var(--bg)",padding:24 }}>
        <div className="card" style={{ maxWidth:440,width:"100%",padding:40,textAlign:"center" }}>
          <div style={{ fontSize:48,marginBottom:16 }}>{selectedRole.icon}</div>
          <h2 style={{ fontSize:24,color:"var(--navy)",marginBottom:8 }}>Welcome, {selectedRole.label}</h2>
          <p style={{ color:"#64748b",marginBottom:32,fontSize:14 }}>Demo login — no password required in prototype</p>
          <div style={{ background:"#f8fafb",borderRadius:12,padding:16,marginBottom:24,textAlign:"left" }}>
            <div style={{ fontSize:13,color:"#64748b",marginBottom:4 }}>Signing in as</div>
            <div style={{ fontWeight:700,color:"var(--navy)",fontSize:16 }}>{selectedRole.icon} {selectedRole.label}</div>
          </div>
          <button className="btn-jade" onClick={() => onLogin(selected)} style={{ width:"100%",padding:"14px",borderRadius:10,fontWeight:700,fontSize:16,fontFamily:"var(--font-body)" }}>
            Enter Dashboard →
          </button>
          <button onClick={() => setStep(1)} style={{ marginTop:12,background:"none",border:"none",color:"#64748b",cursor:"pointer",fontSize:13 }}>← Back to role selection</button>
        </div>
      </div>
    );
  }

  return (
    <div className="fade-in" style={{ minHeight:"100vh",background:"var(--bg)",padding:"40px 24px" }}>
      <div style={{ maxWidth:760,margin:"0 auto" }}>
        <div style={{ textAlign:"center",marginBottom:40 }}>
          <div style={{ fontSize:14,fontWeight:700,color:"var(--jade)",letterSpacing:1,marginBottom:12 }}>HK SPORTPATH</div>
          <h1 style={{ fontSize:32,color:"var(--navy)",marginBottom:10 }}>Who are you?</h1>
          <p style={{ color:"#64748b" }}>Select your role to personalise your experience</p>
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:16,marginBottom:32 }}>
          {roles.map(r => (
            <div key={r.role} className={`role-card ${selected === r.role ? "selected" : ""}`}
              onClick={() => setSelected(r.role)}
              style={{ background:"#fff",boxShadow:"0 2px 12px rgba(0,0,0,.07)" }}>
              <div style={{ fontSize:36,marginBottom:12 }}>{r.icon}</div>
              <div style={{ fontWeight:700,color:"var(--navy)",marginBottom:6 }}>{r.label}</div>
              <div style={{ fontSize:12.5,color:"#64748b",lineHeight:1.5 }}>{r.desc}</div>
              {selected === r.role && (
                <div style={{ marginTop:12,display:"flex",alignItems:"center",gap:6,color:"var(--jade)",fontWeight:700,fontSize:13 }}>
                  <Icon name="check" size={14} color="var(--jade)"/> Selected
                </div>
              )}
            </div>
          ))}
        </div>
        {selected && (
          <div style={{ textAlign:"center" }} className="slide-up">
            <button className="btn-jade" onClick={() => setStep(2)} style={{ padding:"14px 48px",borderRadius:10,fontWeight:700,fontSize:16,fontFamily:"var(--font-body)" }}>
              Continue as {selectedRole.label} →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// ── SIDEBAR NAV ───────────────────────────────────────────────────────────────
const Sidebar = ({ role, active, setActive, onLogout }) => {
  const navItems = {
    student: [
      { id:"dashboard", label:"Dashboard", icon:"home" },
      { id:"assess", label:"My FMS Scores", icon:"clipboard" },
      { id:"tracker", label:"Activity Log", icon:"activity" },
      { id:"sports", label:"Sport Match", icon:"star" },
      { id:"planner", label:"My Plan", icon:"calendar" },
      { id:"wellness", label:"Wellness", icon:"heart" },
      { id:"education", label:"Learn", icon:"book" },
      { id:"facilities", label:"Find Facilities", icon:"map" },
      { id:"events", label:"Events", icon:"trophy" },
    ],
    parent: [
      { id:"dashboard", label:"Dashboard", icon:"home" },
      { id:"tracker", label:"Child's Activity", icon:"activity" },
      { id:"wellness", label:"Wellness Alerts", icon:"heart" },
      { id:"education", label:"Education Hub", icon:"book" },
      { id:"facilities", label:"Facilities", icon:"map" },
      { id:"events", label:"Events", icon:"trophy" },
    ],
    teacher: [
      { id:"dashboard", label:"Dashboard", icon:"home" },
      { id:"assess", label:"FMS Assessment", icon:"clipboard" },
      { id:"tracker", label:"Class Activity", icon:"activity" },
      { id:"wellness", label:"Overload Monitor", icon:"heart" },
      { id:"education", label:"Resources", icon:"book" },
    ],
    coach: [
      { id:"dashboard", label:"Dashboard", icon:"home" },
      { id:"assess", label:"Squad Scores", icon:"clipboard" },
      { id:"tracker", label:"Training Log", icon:"activity" },
      { id:"planner", label:"Dev Planner", icon:"calendar" },
      { id:"wellness", label:"Load Monitor", icon:"heart" },
      { id:"education", label:"Coaching Hub", icon:"book" },
    ],
    admin: [
      { id:"dashboard", label:"Dashboard", icon:"home" },
      { id:"tracker", label:"District Stats", icon:"chart" },
      { id:"facilities", label:"Facilities", icon:"map" },
      { id:"events", label:"Events", icon:"trophy" },
      { id:"settings", label:"Settings", icon:"settings" },
    ],
  };

  const items = navItems[role] || navItems.student;
  const roleColors = { student:"#0a7c5c", parent:"#7c3aed", teacher:"#d97706", coach:"#dc2626", admin:"#0369a1" };
  const roleIcons = { student:"🎒", parent:"👨‍👩‍👧", teacher:"🏫", coach:"📋", admin:"🛡️" };
  const roleLabels = { student:"Student Dashboard", parent:"Parent Dashboard", teacher:"Teacher Portal", coach:"Coach Portal", admin:"Admin Portal" };

  return (
    <div style={{ width:220,background:"#fff",borderRight:"1px solid #e2e8f0",display:"flex",flexDirection:"column",height:"100vh",position:"sticky",top:0,overflowY:"auto" }}>
      <div style={{ padding:"20px 16px",borderBottom:"1px solid #f1f5f9" }}>
        <div style={{ fontWeight:800,fontSize:17,color:"var(--jade)",letterSpacing:.5,marginBottom:4 }}>HK SportPath</div>
        <div style={{ display:"flex",alignItems:"center",gap:8,marginTop:10,background:"#f8fafb",borderRadius:10,padding:"10px 12px" }}>
          <span style={{ fontSize:22 }}>{roleIcons[role]}</span>
          <div>
            <div style={{ fontWeight:700,fontSize:12,color:roleColors[role] }}>{roleLabels[role]}</div>
            <div style={{ fontSize:11,color:"#94a3b8" }}>Demo User</div>
          </div>
        </div>
      </div>
      <nav style={{ flex:1,padding:"12px 10px" }}>
        {items.map(item => (
          <div key={item.id} className={`nav-item ${active === item.id ? "active" : ""}`}
            onClick={() => setActive(item.id)}>
            <Icon name={item.icon} size={17} color={active === item.id ? "var(--jade)" : "#94a3b8"}/>
            {item.label}
          </div>
        ))}
      </nav>
      <div style={{ padding:"12px 10px",borderTop:"1px solid #f1f5f9" }}>
        <div className="nav-item" onClick={onLogout}>
          <Icon name="logout" size={17} color="#94a3b8"/> Sign Out
        </div>
      </div>
    </div>
  );
};

// ── DASHBOARDS ────────────────────────────────────────────────────────────────
const StudentDashboard = ({ setActive }) => {
  const student = STUDENTS[0];
  return (
    <div className="slide-up">
      <div style={{ marginBottom:24 }}>
        <h2 style={{ fontSize:26,color:"var(--navy)",margin:0 }}>Good morning, {student.name.split(" ")[1]} 👋</h2>
        <p style={{ color:"#64748b",marginTop:4 }}>Here's your SportPath overview for this week</p>
      </div>
      {/* Key stats */}
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:16,marginBottom:24 }}>
        {[
          { label:"FMS Score", value:student.fms_score, suffix:"/100", color:"var(--jade)", icon:"📐" },
          { label:"Active Days", value:student.participation_days, suffix:"/7", color:"#7c3aed", icon:"📅" },
          { label:"Wellness", value:student.wellness, suffix:"%", color:"#d97706", icon:"❤️" },
          { label:"Sports", value:student.sport_focus.length, suffix:" active", color:"#0369a1", icon:"🏆" },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div style={{ fontSize:22,marginBottom:10 }}>{s.icon}</div>
            <div style={{ fontSize:28,fontWeight:800,color:s.color }}>{s.value}<span style={{ fontSize:14,color:"#94a3b8" }}>{s.suffix}</span></div>
            <div style={{ fontSize:13,color:"#64748b",marginTop:2 }}>{s.label}</div>
          </div>
        ))}
      </div>
      {/* Alerts */}
      <div style={{ marginBottom:20 }}>
        <Alert type="info" message="Your leaping and galloping scores can improve — your PE teacher has scheduled a session Friday."/>
      </div>
      {/* Two columns */}
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginBottom:20 }}>
        {/* Activity this week */}
        <div className="card" style={{ padding:22 }}>
          <div style={{ fontWeight:700,color:"var(--navy)",marginBottom:16,fontSize:15 }}>Activity This Week</div>
          <BarChart data={PARTICIPATION_LOG}/>
          <div style={{ marginTop:12,display:"flex",justifyContent:"space-between",fontSize:12,color:"#94a3b8" }}>
            <span>Total: 320 min</span>
            <span style={{ color:"var(--jade)",fontWeight:700 }}>Target: 420 min ✓</span>
          </div>
        </div>
        {/* Sport recommendations */}
        <div className="card" style={{ padding:22 }}>
          <div style={{ fontWeight:700,color:"var(--navy)",marginBottom:14,fontSize:15 }}>Top Sport Matches</div>
          {SPORTS_CATALOG.slice(0,4).map((sp, i) => (
            <div key={sp.id} style={{ display:"flex",alignItems:"center",gap:12,marginBottom:12 }}>
              <span style={{ fontSize:22 }}>{sp.icon}</span>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:600,fontSize:13,color:"var(--navy)",marginBottom:2 }}>{sp.name}</div>
                <div className="progress-bar"><div className="progress-fill" style={{ width:`${[88,82,76,71][i]}%` }}/></div>
              </div>
              <span style={{ fontSize:12,fontWeight:700,color:"var(--jade)" }}>{[88,82,76,71][i]}%</span>
            </div>
          ))}
          <button className="btn-outline" onClick={() => setActive("sports")} style={{ marginTop:8,width:"100%",padding:"9px",borderRadius:8,fontWeight:600,fontSize:13,fontFamily:"var(--font-body)" }}>View Full Recommendations →</button>
        </div>
      </div>
      {/* Development stage */}
      <div className="card" style={{ padding:22 }}>
        <div style={{ fontWeight:700,color:"var(--navy)",marginBottom:14,fontSize:15 }}>Development Stage: Foundation (FTEM)</div>
        <div style={{ display:"flex",gap:8,alignItems:"center" }}>
          {["Foundation","Talent","Elite","Mastery"].map((stage, i) => (
            <div key={stage} style={{ flex:1,textAlign:"center" }}>
              <div style={{ height:8,borderRadius:4,background:i === 0 ? "var(--jade)" : "#e2e8f0",marginBottom:6 }}/>
              <span style={{ fontSize:11,color:i === 0 ? "var(--jade)" : "#94a3b8",fontWeight:i === 0 ? 700 : 400 }}>{stage}</span>
            </div>
          ))}
        </div>
        <p style={{ fontSize:13,color:"#64748b",marginTop:12,lineHeight:1.6 }}>
          You're in the <strong>Foundation stage</strong>. Focus on enjoying multiple sports and building fundamental movement skills. No pressure to specialise yet!
        </p>
      </div>
    </div>
  );
};

const TeacherDashboard = ({ setActive }) => (
  <div className="slide-up">
    <div style={{ marginBottom:24 }}>
      <h2 style={{ fontSize:26,color:"var(--navy)",margin:0 }}>Class Overview — Pui Ching Middle School</h2>
      <p style={{ color:"#64748b",marginTop:4 }}>8 students tracked · 3 alerts · Assessment due Friday</p>
    </div>
    <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:24 }}>
      {[["8","Students Tracked"],["72","Avg FMS Score"],["3","Overload Alerts"],["2","Assessments Due"]].map(([v,l]) => (
        <div key={l} className="stat-card">
          <div style={{ fontSize:26,fontWeight:800,color:"var(--jade)" }}>{v}</div>
          <div style={{ fontSize:12,color:"#64748b",marginTop:2 }}>{l}</div>
        </div>
      ))}
    </div>
    <div style={{ marginBottom:16 }}>
      <Alert type="warning" message="Ho Man-Kit (F2A) wellness score is 55 — possible overload. Review training schedule."/>
    </div>
    <div className="card" style={{ padding:22, marginBottom:20 }}>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16 }}>
        <div style={{ fontWeight:700,color:"var(--navy)",fontSize:15 }}>Student Roster</div>
        <button className="btn-jade" onClick={() => setActive("assess")} style={{ padding:"8px 16px",borderRadius:8,fontWeight:600,fontSize:13,fontFamily:"var(--font-body)" }}>+ New Assessment</button>
      </div>
      <div style={{ overflowX:"auto" }}>
        <table style={{ width:"100%",borderCollapse:"collapse",fontSize:13 }}>
          <thead>
            <tr style={{ borderBottom:"2px solid #f1f5f9" }}>
              {["Name","Class","FMS","Days Active","Wellness","Stage","Action"].map(h => (
                <th key={h} style={{ textAlign:"left",padding:"8px 10px",color:"#94a3b8",fontWeight:600,fontSize:12 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {STUDENTS.filter(s => s.school_id === 1).map(s => (
              <tr key={s.id} style={{ borderBottom:"1px solid #f8fafb" }}>
                <td style={{ padding:"10px",fontWeight:600,color:"var(--navy)" }}>{s.name}</td>
                <td style={{ padding:"10px",color:"#64748b" }}>{s.class}</td>
                <td style={{ padding:"10px" }}>
                  <span style={{ fontWeight:700,color:s.fms_score >= 80 ? "var(--jade)" : s.fms_score >= 65 ? "#d97706" : "#dc2626" }}>{s.fms_score}</span>
                </td>
                <td style={{ padding:"10px",color:"#64748b" }}>{s.participation_days}/7</td>
                <td style={{ padding:"10px" }}>
                  <span style={{ fontWeight:700,color:s.wellness >= 75 ? "var(--jade)" : s.wellness >= 60 ? "#d97706" : "#dc2626" }}>{s.wellness}%</span>
                </td>
                <td style={{ padding:"10px" }}>
                  <Badge text={s.stage} color={s.stage==="Elite"?"#7c3aed":s.stage==="Talent"?"#d97706":"var(--jade)"} bg={s.stage==="Elite"?"#f3e8ff":s.stage==="Talent"?"#fff7ed":"var(--jade-xl)"}/>
                </td>
                <td style={{ padding:"10px" }}>
                  <button className="btn-outline" style={{ padding:"5px 12px",borderRadius:6,fontWeight:600,fontSize:12,fontFamily:"var(--font-body)" }}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

const ParentDashboard = ({ setActive }) => {
  const child = STUDENTS[0];
  return (
    <div className="slide-up">
      <div style={{ marginBottom:24 }}>
        <h2 style={{ fontSize:26,color:"var(--navy)",margin:0 }}>Parent Dashboard</h2>
        <p style={{ color:"#64748b",marginTop:4 }}>Monitoring: {child.name} · {child.class} · Pui Ching Middle School</p>
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:20,marginBottom:24 }}>
        <div className="card" style={{ padding:24,textAlign:"center" }}>
          <Ring pct={child.fms_score} size={100} label="FMS"/>
          <div style={{ fontWeight:600,marginTop:12,color:"var(--navy)" }}>Movement Skills</div>
          <div style={{ fontSize:12,color:"#64748b",marginTop:4 }}>Good — above class average</div>
        </div>
        <div className="card" style={{ padding:24,textAlign:"center" }}>
          <Ring pct={Math.round((child.participation_days/7)*100)} size={100} color="#7c3aed" label="Active"/>
          <div style={{ fontWeight:600,marginTop:12,color:"var(--navy)" }}>Active Days</div>
          <div style={{ fontSize:12,color:"#64748b",marginTop:4 }}>{child.participation_days} of 7 days this week</div>
        </div>
        <div className="card" style={{ padding:24,textAlign:"center" }}>
          <Ring pct={child.wellness} size={100} color="#d97706" label="Wellness"/>
          <div style={{ fontWeight:600,marginTop:12,color:"var(--navy)" }}>Wellness</div>
          <div style={{ fontSize:12,color:"#64748b",marginTop:4 }}>Healthy — no overload flags</div>
        </div>
      </div>
      <div style={{ marginBottom:16 }}>
        <Alert type="success" message="No overload or wellness concerns this week. Siu-Ming is on track with his Foundation stage goals."/>
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:20 }}>
        <div className="card" style={{ padding:22 }}>
          <div style={{ fontWeight:700,color:"var(--navy)",marginBottom:14,fontSize:15 }}>Upcoming Events Near You</div>
          {EVENTS.slice(0,3).map(ev => (
            <div key={ev.id} style={{ display:"flex",gap:12,marginBottom:12,padding:10,background:"#f8fafb",borderRadius:10 }}>
              <span style={{ fontSize:24 }}>{ev.icon}</span>
              <div>
                <div style={{ fontWeight:600,fontSize:13,color:"var(--navy)" }}>{ev.title}</div>
                <div style={{ fontSize:12,color:"#64748b" }}>{ev.date} · {ev.district}</div>
              </div>
            </div>
          ))}
          <button className="btn-outline" onClick={() => setActive("events")} style={{ width:"100%",padding:"9px",borderRadius:8,fontWeight:600,fontSize:13,marginTop:8,fontFamily:"var(--font-body)" }}>See All Events →</button>
        </div>
        <div className="card" style={{ padding:22 }}>
          <div style={{ fontWeight:700,color:"var(--navy)",marginBottom:14,fontSize:15 }}>For Parents — Must Read</div>
          {EDUCATION_RESOURCES.filter(r => r.target.includes("parent")).slice(0,4).map(r => (
            <div key={r.id} style={{ display:"flex",gap:10,marginBottom:12,alignItems:"flex-start" }}>
              <span style={{ fontSize:20 }}>{r.icon}</span>
              <div>
                <div style={{ fontWeight:600,fontSize:12.5,color:"var(--navy)",lineHeight:1.4 }}>{r.title}</div>
                <div style={{ fontSize:11,color:"#94a3b8",marginTop:2 }}>{r.read} read · {r.category}</div>
              </div>
            </div>
          ))}
          <button className="btn-outline" onClick={() => setActive("education")} style={{ width:"100%",padding:"9px",borderRadius:8,fontWeight:600,fontSize:13,marginTop:8,fontFamily:"var(--font-body)" }}>Open Education Hub →</button>
        </div>
      </div>
    </div>
  );
};

const AdminDashboard = () => (
  <div className="slide-up">
    <div style={{ marginBottom:24 }}>
      <h2 style={{ fontSize:26,color:"var(--navy)",margin:0 }}>District Overview</h2>
      <p style={{ color:"#64748b",marginTop:4 }}>Hong Kong — All Districts — Spring Term 2025</p>
    </div>
    <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:24 }}>
      {[["2,408","Total Students"],["48","Schools"],["72.4","Avg FMS Score"],["4.2/7","Avg Active Days"]].map(([v,l]) => (
        <div key={l} className="stat-card">
          <div style={{ fontSize:26,fontWeight:800,color:"var(--jade)" }}>{v}</div>
          <div style={{ fontSize:12,color:"#64748b",marginTop:2 }}>{l}</div>
        </div>
      ))}
    </div>
    <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginBottom:20 }}>
      <div className="card" style={{ padding:22 }}>
        <div style={{ fontWeight:700,color:"var(--navy)",marginBottom:16,fontSize:15 }}>Schools Enrolled</div>
        {SCHOOLS.map(sch => (
          <div key={sch.id} style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:"1px solid #f1f5f9" }}>
            <div>
              <div style={{ fontWeight:600,fontSize:13,color:"var(--navy)" }}>{sch.name}</div>
              <div style={{ fontSize:12,color:"#94a3b8" }}>{sch.district} · {sch.type}</div>
            </div>
            <Badge text="Active" color="var(--jade)" bg="var(--jade-xl)"/>
          </div>
        ))}
      </div>
      <div className="card" style={{ padding:22 }}>
        <div style={{ fontWeight:700,color:"var(--navy)",marginBottom:16,fontSize:15 }}>Stage Distribution</div>
        {[["Foundation",60],["Talent",28],["Elite",10],["Mastery",2]].map(([stage, pct]) => (
          <div key={stage} style={{ marginBottom:14 }}>
            <div style={{ display:"flex",justifyContent:"space-between",marginBottom:4 }}>
              <span style={{ fontSize:13,fontWeight:600,color:"#334155" }}>{stage}</span>
              <span style={{ fontSize:13,fontWeight:700,color:"var(--jade)" }}>{pct}%</span>
            </div>
            <div className="progress-bar"><div className="progress-fill" style={{ width:`${pct}%` }}/></div>
          </div>
        ))}
      </div>
    </div>
    <div style={{ marginBottom:16 }}>
      <Alert type="warning" message="District alert: 18% of students below baseline activity levels. Recommend LCSD community programme outreach in Yuen Long and Tuen Mun."/>
    </div>
  </div>
);

// ── FMS ASSESSMENT MODULE ─────────────────────────────────────────────────────
const FMSAssessment = ({ role }) => {
  const [selectedStudent, setSelectedStudent] = useState(STUDENTS[0]);
  const [scores, setScores] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const isTeacher = role === "teacher" || role === "coach";

  const handleScore = (skillId, val) => setScores(s => ({ ...s, [skillId]: Math.min(parseInt(val) || 0, FMS_SKILLS.find(f => f.id === skillId).max) }));

  const totalScore = FMS_SKILLS.reduce((acc, skill) => acc + (scores[skill.id] || 0), 0);
  const maxScore = FMS_SKILLS.reduce((acc, skill) => acc + skill.max, 0);
  const pct = Math.round((totalScore / maxScore) * 100);

  const locomotor = FMS_SKILLS.filter(s => s.category === "Locomotor");
  const object = FMS_SKILLS.filter(s => s.category === "Object Control");

  return (
    <div className="slide-up">
      <div style={{ marginBottom:24 }}>
        <h2 style={{ fontSize:26,color:"var(--navy)",margin:0 }}>FMS Assessment — TGMD-2</h2>
        <p style={{ color:"#64748b",marginTop:4 }}>Fundamental Movement Skills · Test of Gross Motor Development (2nd Edition)</p>
      </div>
      {isTeacher && (
        <div className="card" style={{ padding:20,marginBottom:20 }}>
          <div style={{ fontWeight:600,fontSize:14,color:"var(--navy)",marginBottom:12 }}>Select Student</div>
          <div style={{ display:"flex",gap:10,flexWrap:"wrap" }}>
            {STUDENTS.filter(s => s.school_id === 1).map(s => (
              <button key={s.id} onClick={() => { setSelectedStudent(s); setScores({}); setSubmitted(false); }}
                style={{ padding:"8px 16px",borderRadius:8,border:selectedStudent.id === s.id ? "2px solid var(--jade)" : "1.5px solid #e2e8f0",
                  background:selectedStudent.id === s.id ? "var(--jade-xl)" : "#fff",
                  color:selectedStudent.id === s.id ? "var(--jade)" : "#64748b",fontWeight:600,fontSize:13,cursor:"pointer" }}>
                {s.name}
              </button>
            ))}
          </div>
        </div>
      )}
      <div style={{ display:"grid",gridTemplateColumns:"2fr 1fr",gap:20 }}>
        <div>
          {submitted ? (
            <div className="card" style={{ padding:30,textAlign:"center" }}>
              <div style={{ fontSize:48,marginBottom:16 }}>✅</div>
              <h3 style={{ color:"var(--jade)",margin:"0 0 8px" }}>Assessment Saved!</h3>
              <p style={{ color:"#64748b",marginBottom:20 }}>Score: {totalScore}/{maxScore} ({pct}%)</p>
              <div style={{ marginBottom:20 }}><Ring pct={pct} size={120}/></div>
              <div style={{ background:"var(--jade-xl)",borderRadius:12,padding:16,textAlign:"left",marginBottom:20 }}>
                <div style={{ fontWeight:700,color:"var(--jade)",marginBottom:8 }}>Recommendations</div>
                <ul style={{ margin:0,paddingLeft:16,color:"#334155",fontSize:13,lineHeight:1.8 }}>
                  {pct < 60 && <li>Focus on locomotor fundamentals — running form, hopping technique</li>}
                  {pct >= 60 && pct < 80 && <li>Good foundation — work on object control skills (throwing, catching)</li>}
                  {pct >= 80 && <li>Excellent! Ready to begin sport-specific skill development</li>}
                  <li>Schedule next assessment in 8–10 weeks</li>
                </ul>
              </div>
              <button className="btn-jade" onClick={() => { setScores({}); setSubmitted(false); }}
                style={{ padding:"10px 28px",borderRadius:8,fontWeight:600,fontSize:14,fontFamily:"var(--font-body)" }}>
                New Assessment
              </button>
            </div>
          ) : (
            <>
              {[{ label:"Locomotor Skills", items: locomotor }, { label:"Object Control Skills", items: object }].map(group => (
                <div key={group.label} className="card" style={{ padding:22,marginBottom:16 }}>
                  <div style={{ fontWeight:700,color:"var(--navy)",marginBottom:16,fontSize:15 }}>{group.label}</div>
                  <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
                    {group.items.map(skill => (
                      <div key={skill.id} className="assessment-box">
                        <div style={{ display:"flex",justifyContent:"space-between",marginBottom:8 }}>
                          <span style={{ fontWeight:600,fontSize:13,color:"var(--navy)" }}>{skill.label}</span>
                          <span style={{ fontSize:11,color:"#94a3b8" }}>Max: {skill.max}</span>
                        </div>
                        <div style={{ display:"flex",alignItems:"center",gap:10 }}>
                          <input type="range" min={0} max={skill.max} value={scores[skill.id] || 0}
                            onChange={e => handleScore(skill.id, e.target.value)}
                            style={{ flex:1,accentColor:"var(--jade)" }}/>
                          <span style={{ fontWeight:700,color:"var(--jade)",width:28,textAlign:"right" }}>{scores[skill.id] || 0}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <button className="btn-jade" onClick={() => setSubmitted(true)}
                style={{ width:"100%",padding:"14px",borderRadius:10,fontWeight:700,fontSize:15,fontFamily:"var(--font-body)" }}>
                Save Assessment →
              </button>
            </>
          )}
        </div>
        {/* Right panel */}
        <div>
          <div className="card" style={{ padding:22,marginBottom:16,textAlign:"center" }}>
            <div style={{ fontWeight:700,color:"var(--navy)",marginBottom:16,fontSize:14 }}>Live Score</div>
            <Ring pct={totalScore > 0 ? pct : selectedStudent.fms_score} size={110}/>
            <div style={{ marginTop:12,fontSize:13,color:"#64748b" }}>
              {totalScore > 0 ? `${totalScore}/${maxScore} points` : `Previous: ${selectedStudent.fms_score}/100`}
            </div>
          </div>
          <div className="card" style={{ padding:20 }}>
            <div style={{ fontWeight:700,color:"var(--navy)",marginBottom:12,fontSize:14 }}>Assessing</div>
            <div style={{ display:"flex",alignItems:"center",gap:10 }}>
              <div style={{ width:40,height:40,borderRadius:99,background:"var(--jade-xl)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,color:"var(--jade)",fontSize:16 }}>
                {selectedStudent.name[0]}
              </div>
              <div>
                <div style={{ fontWeight:700,fontSize:13,color:"var(--navy)" }}>{selectedStudent.name}</div>
                <div style={{ fontSize:12,color:"#94a3b8" }}>Age {selectedStudent.age} · {selectedStudent.class}</div>
              </div>
            </div>
            <div style={{ marginTop:14,fontSize:12,color:"#64748b",lineHeight:1.6 }}>
              <strong>Stage:</strong> {selectedStudent.stage}<br/>
              <strong>Last assessment:</strong> 8 weeks ago<br/>
              <strong>Previous score:</strong> {selectedStudent.fms_score}/100
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ── PARTICIPATION TRACKER ──────────────────────────────────────────────────────
const ParticipationTracker = ({ role }) => {
  const [logForm, setLogForm] = useState({ sport:"Swimming", duration:30, intensity:"Moderate" });
  const [logged, setLogged] = useState(false);

  const weekly = PARTICIPATION_LOG.reduce((a, d) => a + d.minutes, 0);
  const whoTarget = 420;

  return (
    <div className="slide-up">
      <div style={{ marginBottom:24 }}>
        <h2 style={{ fontSize:26,color:"var(--navy)",margin:0 }}>Participation Tracker</h2>
        <p style={{ color:"#64748b",marginTop:4 }}>Log activity · Monitor WHO guidelines · Track trends</p>
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"2fr 1fr",gap:20 }}>
        <div>
          {/* Weekly chart */}
          <div className="card" style={{ padding:22,marginBottom:20 }}>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:20 }}>
              <div>
                <div style={{ fontWeight:700,color:"var(--navy)",fontSize:15 }}>This Week's Activity</div>
                <div style={{ fontSize:13,color:"#64748b",marginTop:2 }}>{weekly} / {whoTarget} min · WHO target for youth: 60min/day</div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:22,fontWeight:800,color:"var(--jade)" }}>{Math.round((weekly/whoTarget)*100)}%</div>
                <div style={{ fontSize:11,color:"#94a3b8" }}>of weekly goal</div>
              </div>
            </div>
            <BarChart data={PARTICIPATION_LOG} height={100}/>
            <div style={{ marginTop:16 }}>
              <div className="progress-bar" style={{ height:12 }}>
                <div className="progress-fill" style={{ width:`${Math.min((weekly/whoTarget)*100,100)}%`,height:12,transition:"width .6s" }}/>
              </div>
              <div style={{ display:"flex",justifyContent:"space-between",marginTop:4,fontSize:11,color:"#94a3b8" }}>
                <span>0 min</span><span>{whoTarget} min (WHO)</span>
              </div>
            </div>
          </div>
          {/* Daily log */}
          <div className="card" style={{ padding:22 }}>
            <div style={{ fontWeight:700,color:"var(--navy)",marginBottom:16,fontSize:15 }}>Daily Log</div>
            {PARTICIPATION_LOG.map((day, i) => (
              <div key={i} style={{ display:"flex",alignItems:"center",gap:14,padding:"10px 0",borderBottom:"1px solid #f8fafb" }}>
                <div style={{ width:36,textAlign:"center",fontWeight:700,fontSize:13,color:"#64748b" }}>{day.date}</div>
                <div style={{ width:8,height:8,borderRadius:99,background:day.minutes > 0 ? "var(--jade)" : "#e2e8f0" }}/>
                {day.minutes > 0 ? (
                  <>
                    <span style={{ fontSize:18 }}>{SPORTS_CATALOG.find(s => s.name === day.sport)?.icon || "🏃"}</span>
                    <span style={{ fontWeight:600,fontSize:13,color:"var(--navy)",flex:1 }}>{day.sport}</span>
                    <span style={{ fontSize:13,color:"#64748b" }}>{day.minutes} min</span>
                    <Badge text={day.intensity} color={day.intensity==="High"?"#dc2626":day.intensity==="Moderate"?"#d97706":"#0369a1"} bg={day.intensity==="High"?"#fef2f2":day.intensity==="Moderate"?"#fff7ed":"#eff6ff"}/>
                  </>
                ) : (
                  <span style={{ fontSize:13,color:"#94a3b8",flex:1 }}>Rest day</span>
                )}
              </div>
            ))}
          </div>
        </div>
        {/* Log form */}
        <div>
          <div className="card" style={{ padding:22,marginBottom:16 }}>
            <div style={{ fontWeight:700,color:"var(--navy)",marginBottom:16,fontSize:15 }}>Log Activity</div>
            {logged ? (
              <div style={{ textAlign:"center",padding:"20px 0" }}>
                <div style={{ fontSize:36,marginBottom:8 }}>✅</div>
                <div style={{ fontWeight:700,color:"var(--jade)",marginBottom:4 }}>Logged!</div>
                <button onClick={() => setLogged(false)} className="btn-outline" style={{ marginTop:12,padding:"8px 20px",borderRadius:8,fontWeight:600,fontSize:13,fontFamily:"var(--font-body)" }}>Log Another</button>
              </div>
            ) : (
              <>
                <div style={{ marginBottom:14 }}>
                  <label style={{ fontSize:13,fontWeight:600,color:"#334155",display:"block",marginBottom:6 }}>Sport / Activity</label>
                  <select value={logForm.sport} onChange={e => setLogForm(f => ({...f, sport:e.target.value}))}
                    style={{ width:"100%",padding:"10px",borderRadius:8,border:"1.5px solid #e2e8f0",fontSize:13,outline:"none" }}>
                    {SPORTS_CATALOG.map(s => <option key={s.id} value={s.name}>{s.icon} {s.name}</option>)}
                  </select>
                </div>
                <div style={{ marginBottom:14 }}>
                  <label style={{ fontSize:13,fontWeight:600,color:"#334155",display:"block",marginBottom:6 }}>Duration: {logForm.duration} min</label>
                  <input type="range" min={5} max={180} step={5} value={logForm.duration}
                    onChange={e => setLogForm(f => ({...f, duration:+e.target.value}))}
                    style={{ width:"100%",accentColor:"var(--jade)" }}/>
                </div>
                <div style={{ marginBottom:20 }}>
                  <label style={{ fontSize:13,fontWeight:600,color:"#334155",display:"block",marginBottom:8 }}>Intensity</label>
                  <div style={{ display:"flex",gap:8 }}>
                    {["Low","Moderate","High"].map(lvl => (
                      <button key={lvl} onClick={() => setLogForm(f => ({...f, intensity:lvl}))}
                        className={`tab-btn ${logForm.intensity === lvl ? "active" : ""}`}
                        style={{ flex:1 }}>{lvl}</button>
                    ))}
                  </div>
                </div>
                <button className="btn-jade" onClick={() => setLogged(true)} style={{ width:"100%",padding:"12px",borderRadius:8,fontWeight:700,fontSize:14,fontFamily:"var(--font-body)" }}>
                  Log Activity ✓
                </button>
              </>
            )}
          </div>
          <div className="card" style={{ padding:20 }}>
            <div style={{ fontWeight:700,color:"var(--navy)",marginBottom:12,fontSize:14 }}>This Month</div>
            <WellnessBar label="Cardio" value={78} color="var(--jade)"/>
            <WellnessBar label="Strength" value={45} color="#7c3aed"/>
            <WellnessBar label="Flexibility" value={32} color="#d97706"/>
            <div style={{ fontSize:12,color:"#94a3b8",marginTop:8,lineHeight:1.5 }}>
              Tip: Add flexibility work (yoga, stretching) to balance your training profile
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ── SPORT RECOMMENDATION ENGINE ───────────────────────────────────────────────
const SportEngine = () => {
  const student = STUDENTS[0];
  const [filter, setFilter] = useState("All");
  const categories = ["All","Aerobic","Speed/Power","Agility","Reaction","Flexibility","Endurance","Power"];

  const getMatch = (sport) => {
    const base = [88,82,76,71,68,65,62,58,55,50];
    return base[SPORTS_CATALOG.indexOf(sport)] || 50;
  };

  const filtered = filter === "All" ? SPORTS_CATALOG : SPORTS_CATALOG.filter(s => s.strength === filter);

  return (
    <div className="slide-up">
      <div style={{ marginBottom:24 }}>
        <h2 style={{ fontSize:26,color:"var(--navy)",margin:0 }}>Sport Recommendation Engine</h2>
        <p style={{ color:"#64748b",marginTop:4 }}>Based on {student.name}'s FMS profile, movement strengths and interests</p>
      </div>
      {/* Profile summary */}
      <div className="card" style={{ padding:22,marginBottom:20,background:`linear-gradient(135deg, var(--navy) 0%, #0a7c5c 100%)` }}>
        <div style={{ display:"flex",gap:24,alignItems:"center",flexWrap:"wrap" }}>
          <Ring pct={student.fms_score} size={90} color="#4db6c8"/>
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:700,color:"#fff",fontSize:16,marginBottom:4 }}>Movement Profile: {student.name}</div>
            <div style={{ display:"flex",gap:8,flexWrap:"wrap",marginTop:8 }}>
              {[["Running","⚡"],["Jumping","🦘"],["Catching","🎯"]].map(([s,ic]) => (
                <span key={s} style={{ background:"rgba(255,255,255,.15)",color:"#fff",padding:"4px 12px",borderRadius:99,fontSize:12,fontWeight:600 }}>{ic} {s}</span>
              ))}
            </div>
          </div>
          <div style={{ color:"rgba(255,255,255,.7)",fontSize:13,maxWidth:220 }}>
            Strong locomotor skills. Object control (throwing, striking) has room to grow. Aerobic base is solid.
          </div>
        </div>
      </div>
      {/* Filter tabs */}
      <div style={{ display:"flex",gap:8,flexWrap:"wrap",marginBottom:20 }}>
        {categories.map(c => (
          <button key={c} className={`tab-btn ${filter === c ? "active" : ""}`} onClick={() => setFilter(c)}>{c}</button>
        ))}
      </div>
      {/* Sport cards */}
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:16 }}>
        {filtered.map((sport, i) => {
          const match = getMatch(sport);
          return (
            <div key={sport.id} className="card" style={{ padding:20,cursor:"pointer",transition:"transform .2s,box-shadow .2s" }}
              onMouseEnter={e => { e.currentTarget.style.transform="translateY(-4px)"; e.currentTarget.style.boxShadow="0 8px 24px rgba(0,0,0,.12)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow=""; }}>
              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:12 }}>
                <span style={{ fontSize:32 }}>{sport.icon}</span>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:22,fontWeight:800,color:match>=80?"var(--jade)":match>=65?"#d97706":"#dc2626" }}>{match}%</div>
                  <div style={{ fontSize:10,color:"#94a3b8" }}>match</div>
                </div>
              </div>
              <div style={{ fontWeight:700,color:"var(--navy)",marginBottom:4 }}>{sport.name}</div>
              <Badge text={sport.strength} color="#0369a1" bg="#eff6ff"/>
              <div className="progress-bar" style={{ marginTop:12 }}>
                <div className="progress-fill" style={{ width:`${match}%`,background:match>=80?"var(--jade)":match>=65?"#d97706":"#dc2626" }}/>
              </div>
              <div style={{ marginTop:12,fontSize:11.5,color:"#64748b" }}>
                📍 {sport.districts[0]}
                {sport.districts.length > 1 && ` +${sport.districts.length - 1} more`}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ── MULTI-SPORT DEVELOPMENT PLANNER ───────────────────────────────────────────
const DevPlanner = () => {
  const [selectedSports, setSelectedSports] = useState(["Swimming","Basketball"]);
  const [stage, setStage] = useState("Foundation");
  const stages = ["Foundation","Talent","Elite","Mastery"];
  const toggle = (name) => setSelectedSports(s => s.includes(name) ? s.filter(x => x !== name) : s.length < 3 ? [...s, name] : s);

  return (
    <div className="slide-up">
      <div style={{ marginBottom:24 }}>
        <h2 style={{ fontSize:26,color:"var(--navy)",margin:0 }}>Multi-Sport Development Planner</h2>
        <p style={{ color:"#64748b",marginTop:4 }}>FTEM-aligned · Max 3 sports · Stage-appropriate training</p>
      </div>
      <Alert type="info" message="HK SportPath follows evidence-based practice: single-sport specialisation before age 14 is discouraged. Multi-sport builds broader athletic capacity."/>
      <div style={{ display:"grid",gridTemplateColumns:"2fr 1fr",gap:20,marginTop:20 }}>
        <div>
          {/* Stage selector */}
          <div className="card" style={{ padding:22,marginBottom:16 }}>
            <div style={{ fontWeight:700,color:"var(--navy)",marginBottom:14,fontSize:15 }}>Development Stage</div>
            <div style={{ display:"flex",gap:8 }}>
              {stages.map(s => (
                <button key={s} className={`tab-btn ${stage === s ? "active" : ""}`} onClick={() => setStage(s)}>{s}</button>
              ))}
            </div>
            <div style={{ marginTop:16,padding:14,background:"var(--jade-xl)",borderRadius:10,fontSize:13,color:"#334155",lineHeight:1.7 }}>
              {stage === "Foundation" && "Ages 8–13: Focus on fun, multi-sport exploration, FMS development. No pressure to specialise. Circuit training, group learning, enjoyment first."}
              {stage === "Talent" && "Ages 14–16: Begin 1–2 sport focus while maintaining cross-training. Structured S&C (2x/week min). Performance targets introduced gradually."}
              {stage === "Elite" && "Ages 16+: Sport-specific training dominates. Periodisation, sports science support, HKSI pathway possible. Wellness monitoring critical."}
              {stage === "Mastery" && "Senior/adult: Full professional training environment. HKSI support, national competition goals, comprehensive sport science team."}
            </div>
          </div>
          {/* Sport picker */}
          <div className="card" style={{ padding:22,marginBottom:16 }}>
            <div style={{ fontWeight:700,color:"var(--navy)",marginBottom:6,fontSize:15 }}>Select Sports (max 3)</div>
            <div style={{ fontSize:12,color:"#94a3b8",marginBottom:14 }}>{selectedSports.length}/3 selected</div>
            <div style={{ display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:10 }}>
              {SPORTS_CATALOG.map(s => (
                <button key={s.id} onClick={() => toggle(s.name)}
                  style={{ padding:"12px 6px",borderRadius:10,border:selectedSports.includes(s.name) ? "2px solid var(--jade)" : "1.5px solid #e2e8f0",
                    background:selectedSports.includes(s.name) ? "var(--jade-xl)" : "#fff",cursor:"pointer",textAlign:"center",transition:"all .2s" }}>
                  <div style={{ fontSize:24 }}>{s.icon}</div>
                  <div style={{ fontSize:10.5,fontWeight:600,color:selectedSports.includes(s.name) ? "var(--jade)" : "#64748b",marginTop:4 }}>{s.name}</div>
                </button>
              ))}
            </div>
          </div>
          {/* Weekly plan */}
          {selectedSports.length > 0 && (
            <div className="card" style={{ padding:22 }}>
              <div style={{ fontWeight:700,color:"var(--navy)",marginBottom:16,fontSize:15 }}>Suggested Weekly Schedule</div>
              <div style={{ display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:6 }}>
                {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((day, i) => {
                  const sport = i === 0 ? selectedSports[0] : i === 2 ? selectedSports[1] : i === 4 ? selectedSports[0] : i === 5 ? (selectedSports[2] || selectedSports[1]) : null;
                  const sc = SPORTS_CATALOG.find(s => s.name === sport);
                  return (
                    <div key={day} style={{ background:sport ? "var(--jade-xl)" : "#f8fafb",borderRadius:10,padding:"10px 6px",textAlign:"center",border:"1px solid",borderColor:sport ? "rgba(10,124,92,.2)" : "#e2e8f0" }}>
                      <div style={{ fontSize:11,fontWeight:700,color:"#94a3b8",marginBottom:6 }}>{day}</div>
                      {sport ? (
                        <>
                          <div style={{ fontSize:18 }}>{sc?.icon}</div>
                          <div style={{ fontSize:9.5,fontWeight:600,color:"var(--jade)",marginTop:4 }}>{sport}</div>
                        </>
                      ) : (
                        <div style={{ fontSize:11,color:"#cbd5e1" }}>Rest</div>
                      )}
                    </div>
                  );
                })}
              </div>
              <div style={{ marginTop:14,fontSize:12.5,color:"#64748b",lineHeight:1.7 }}>
                ✅ Minimum 2 non-consecutive S&C sessions per week (Duhig, 2014)<br/>
                ✅ Recovery days scheduled<br/>
                ✅ Multi-sport balance maintained
              </div>
            </div>
          )}
        </div>
        {/* Milestone panel */}
        <div className="card" style={{ padding:22,alignSelf:"start" }}>
          <div style={{ fontWeight:700,color:"var(--navy)",marginBottom:16,fontSize:15 }}>Stage Milestones</div>
          {[
            { done:true, label:"FMS score assessed" },
            { done:true, label:"Multi-sport selection made" },
            { done:false, label:"8-week training block started" },
            { done:false, label:"Mid-cycle FMS re-test" },
            { done:false, label:"LCSD programme enrolled" },
            { done:false, label:"Inter-school event registered" },
          ].map((m, i) => (
            <div key={i} style={{ display:"flex",gap:10,alignItems:"flex-start",marginBottom:12 }}>
              <div style={{ width:20,height:20,borderRadius:99,background:m.done ? "var(--jade)" : "#e2e8f0",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1 }}>
                {m.done && <Icon name="check" size={11} color="#fff"/>}
              </div>
              <span style={{ fontSize:13,color:m.done ? "#334155" : "#94a3b8",fontWeight:m.done ? 600 : 400 }}>{m.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ── WELLNESS MONITOR ──────────────────────────────────────────────────────────
const WellnessMonitor = ({ role }) => {
  const [checkin, setCheckin] = useState({ fatigue: 3, mood: 4, pain: false, sleep: 7 });
  const [saved, setSaved] = useState(false);
  const isCoach = role === "teacher" || role === "coach";

  const riskStudents = STUDENTS.filter(s => s.wellness < 70);

  return (
    <div className="slide-up">
      <div style={{ marginBottom:24 }}>
        <h2 style={{ fontSize:26,color:"var(--navy)",margin:0 }}>Wellness & Load Monitor</h2>
        <p style={{ color:"#64748b",marginTop:4 }}>Track fatigue, mood and overload risk · Evidence: Lloyd et al. (2015)</p>
      </div>
      {isCoach && riskStudents.length > 0 && (
        <div style={{ marginBottom:20 }}>
          <Alert type="danger" message={`Overload risk detected: ${riskStudents.map(s => s.name).join(", ")} — wellness below 70%. Review training load immediately.`}/>
        </div>
      )}
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginBottom:20 }}>
        {/* Check-in form */}
        <div className="card" style={{ padding:22 }}>
          <div style={{ fontWeight:700,color:"var(--navy)",marginBottom:20,fontSize:15 }}>Today's Wellness Check-in</div>
          {saved ? (
            <div style={{ textAlign:"center",padding:"30px 0" }}>
              <div style={{ fontSize:48,marginBottom:12 }}>💚</div>
              <div style={{ fontWeight:700,color:"var(--jade)",fontSize:16,marginBottom:4 }}>Saved! Stay active & rested.</div>
              <button onClick={() => setSaved(false)} className="btn-outline" style={{ marginTop:16,padding:"8px 24px",borderRadius:8,fontWeight:600,fontSize:13,fontFamily:"var(--font-body)" }}>Update</button>
            </div>
          ) : (
            <>
              {[
                { key:"fatigue", label:"Fatigue Level", desc:"1 = Fresh · 5 = Exhausted", max:5, color:"#dc2626" },
                { key:"mood", label:"Mood", desc:"1 = Low · 5 = Great", max:5, color:"var(--jade)" },
                { key:"sleep", label:"Sleep (hours)", desc:"Hours last night", max:12, color:"#7c3aed" },
              ].map(({ key, label, desc, max, color }) => (
                <div key={key} style={{ marginBottom:18 }}>
                  <div style={{ display:"flex",justifyContent:"space-between",marginBottom:6 }}>
                    <div>
                      <div style={{ fontWeight:600,fontSize:13,color:"#334155" }}>{label}</div>
                      <div style={{ fontSize:11,color:"#94a3b8" }}>{desc}</div>
                    </div>
                    <span style={{ fontWeight:800,fontSize:20,color }}>{checkin[key]}</span>
                  </div>
                  <input type="range" min={1} max={max} value={checkin[key]}
                    onChange={e => setCheckin(c => ({...c, [key]:+e.target.value}))}
                    style={{ width:"100%",accentColor:color }}/>
                </div>
              ))}
              <div style={{ marginBottom:20 }}>
                <div style={{ fontWeight:600,fontSize:13,color:"#334155",marginBottom:8 }}>Any pain or injury?</div>
                <div style={{ display:"flex",gap:10 }}>
                  {[false, true].map(v => (
                    <button key={String(v)} onClick={() => setCheckin(c => ({...c, pain:v}))}
                      className={`tab-btn ${checkin.pain === v ? "active" : ""}`}>
                      {v ? "⚠️ Yes" : "✅ No"}
                    </button>
                  ))}
                </div>
              </div>
              {checkin.pain && <Alert type="warning" message="Please report this to your PE teacher or coach before your next session."/>}
              <button className="btn-jade" onClick={() => setSaved(true)} style={{ width:"100%",padding:"12px",borderRadius:8,fontWeight:700,marginTop:16,fontFamily:"var(--font-body)" }}>
                Save Check-in ✓
              </button>
            </>
          )}
        </div>
        {/* 4-week trend */}
        <div className="card" style={{ padding:22 }}>
          <div style={{ fontWeight:700,color:"var(--navy)",marginBottom:16,fontSize:15 }}>4-Week Trend</div>
          {WELLNESS_HISTORY.map((w, i) => (
            <div key={i} style={{ marginBottom:16,padding:14,background:"#f8fafb",borderRadius:10 }}>
              <div style={{ fontWeight:700,fontSize:13,color:"var(--navy)",marginBottom:10 }}>{w.week}</div>
              <WellnessBar label="Training Load" value={w.load} color={w.load > 80 ? "#dc2626" : "var(--jade)"}/>
              <WellnessBar label="Fatigue" value={w.fatigue} color={w.fatigue > 60 ? "#d97706" : "#0369a1"}/>
              <WellnessBar label="Mood" value={w.mood} color="var(--jade)"/>
            </div>
          ))}
          <div style={{ marginTop:8,padding:12,background:"#fef2f2",borderRadius:8,fontSize:12,color:"#dc2626",fontWeight:500 }}>
            ⚠️ W3 shows elevated load + fatigue pattern. Monitor closely next cycle.
          </div>
        </div>
      </div>
      {isCoach && (
        <div className="card" style={{ padding:22 }}>
          <div style={{ fontWeight:700,color:"var(--navy)",marginBottom:16,fontSize:15 }}>Squad Wellness Overview</div>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))",gap:12 }}>
            {STUDENTS.filter(s => s.school_id === 1).map(s => (
              <div key={s.id} style={{ padding:14,borderRadius:10,background:s.wellness < 60 ? "#fef2f2" : s.wellness < 75 ? "#fff7ed" : "var(--jade-xl)",border:`1px solid ${s.wellness < 60 ? "#fecaca" : s.wellness < 75 ? "#fed7aa" : "#a7f3d0"}` }}>
                <div style={{ fontWeight:700,fontSize:12,color:"var(--navy)",marginBottom:6 }}>{s.name.split(" ")[0]}</div>
                <div style={{ fontSize:22,fontWeight:800,color:s.wellness < 60 ? "#dc2626" : s.wellness < 75 ? "#d97706" : "var(--jade)" }}>{s.wellness}%</div>
                <div style={{ fontSize:10,color:"#94a3b8",marginTop:2 }}>Wellness</div>
                {s.wellness < 70 && <div style={{ fontSize:10,color:"#dc2626",fontWeight:700,marginTop:4 }}>⚠️ Check in</div>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// ── EDUCATION HUB ─────────────────────────────────────────────────────────────
const EducationHub = ({ role }) => {
  const [activeTab, setActiveTab] = useState("All");
  const tabs = ["All","Development","Research","Nutrition","Wellness","Coaching","Assessment","Pathway"];
  const filtered = activeTab === "All" ? EDUCATION_RESOURCES : EDUCATION_RESOURCES.filter(r => r.category === activeTab);

  return (
    <div className="slide-up">
      <div style={{ marginBottom:24 }}>
        <h2 style={{ fontSize:26,color:"var(--navy)",margin:0 }}>Parent & Coach Education Hub</h2>
        <p style={{ color:"#64748b",marginTop:4 }}>Research-backed resources for everyone in the development pathway</p>
      </div>
      {/* Featured */}
      <div style={{ background:`linear-gradient(135deg, var(--navy), #0a7c5c)`,borderRadius:16,padding:28,marginBottom:24,display:"flex",gap:20,alignItems:"center",flexWrap:"wrap" }}>
        <div style={{ fontSize:48 }}>🏆</div>
        <div style={{ flex:1 }}>
          <div style={{ color:"#4db6c8",fontWeight:700,fontSize:12,letterSpacing:1,marginBottom:6 }}>FEATURED THIS WEEK</div>
          <div style={{ color:"#fff",fontWeight:700,fontSize:18,marginBottom:4 }}>Why Early Specialisation Hurts Young Athletes</div>
          <div style={{ color:"rgba(255,255,255,.6)",fontSize:13 }}>Based on Gould (2010), Lloyd et al. (2015) · 6 min read</div>
        </div>
        <button style={{ padding:"10px 22px",background:"#fff",color:"var(--navy)",borderRadius:8,fontWeight:700,fontSize:13,cursor:"pointer",border:"none",fontFamily:"var(--font-body)" }}>Read Now →</button>
      </div>
      {/* Tabs */}
      <div style={{ display:"flex",gap:8,flexWrap:"wrap",marginBottom:20 }}>
        {tabs.map(t => <button key={t} className={`tab-btn ${activeTab === t ? "active" : ""}`} onClick={() => setActiveTab(t)}>{t}</button>)}
      </div>
      {/* Grid */}
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:16 }}>
        {filtered.map(r => (
          <div key={r.id} className="card" style={{ padding:20,cursor:"pointer" }}
            onMouseEnter={e => { e.currentTarget.style.transform="translateY(-3px)"; e.currentTarget.style.boxShadow="0 8px 24px rgba(0,0,0,.12)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform=""; e.currentTarget.style.boxShadow=""; }}>
            <div style={{ display:"flex",gap:12,marginBottom:14 }}>
              <span style={{ fontSize:28 }}>{r.icon}</span>
              <div>
                <Badge text={r.category} color="#0369a1" bg="#eff6ff"/>
                <div style={{ fontSize:11,color:"#94a3b8",marginTop:4 }}>{r.read} read</div>
              </div>
            </div>
            <div style={{ fontWeight:700,fontSize:14,color:"var(--navy)",marginBottom:8,lineHeight:1.4 }}>{r.title}</div>
            <div style={{ display:"flex",gap:6,flexWrap:"wrap" }}>
              {r.target.map(t => <Badge key={t} text={t} color="#64748b" bg="#f1f5f9"/>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ── FACILITY FINDER ───────────────────────────────────────────────────────────
const FacilityFinder = () => {
  const [filterDistrict, setFilterDistrict] = useState("All");
  const [filterSport, setFilterSport] = useState("All");
  const districts = ["All", ...new Set(FACILITIES.map(f => f.district))];
  const sports = ["All","Swimming","Badminton","Basketball","Athletics","Football","Cycling","Gymnastics","Fencing"];

  const filtered = FACILITIES.filter(f =>
    (filterDistrict === "All" || f.district === filterDistrict) &&
    (filterSport === "All" || f.sports.includes(filterSport))
  );

  return (
    <div className="slide-up">
      <div style={{ marginBottom:24 }}>
        <h2 style={{ fontSize:26,color:"var(--navy)",margin:0 }}>Facility & Programme Finder</h2>
        <p style={{ color:"#64748b",marginTop:4 }}>LCSD centres, pools, courts and elite facilities across all 18 districts</p>
      </div>
      {/* Map placeholder */}
      <div style={{ background:`linear-gradient(135deg, #e0f2fe, #d1fae5)`,borderRadius:16,height:200,marginBottom:20,display:"flex",alignItems:"center",justifyContent:"center",border:"1px solid #bae6fd",position:"relative",overflow:"hidden" }}>
        <div style={{ position:"absolute",inset:0,opacity:.3,backgroundImage:"radial-gradient(circle, #0369a1 1px, transparent 1px)",backgroundSize:"30px 30px" }}/>
        <div style={{ textAlign:"center",position:"relative" }}>
          <div style={{ fontSize:32,marginBottom:8 }}>🗺️</div>
          <div style={{ fontWeight:700,color:"var(--navy)",fontSize:15 }}>Interactive Map</div>
          <div style={{ fontSize:13,color:"#64748b" }}>Google Maps API integration in full build · {FACILITIES.length} facilities loaded</div>
        </div>
        {FACILITIES.map((f, i) => (
          <div key={f.id} style={{ position:"absolute", left:`${15 + i * 15}%`, top:`${25 + (i%2)*30}%`,
            background:f.available ? "var(--jade)" : "#94a3b8", color:"#fff", borderRadius:99, padding:"4px 10px", fontSize:10, fontWeight:700, cursor:"pointer" }}>
            📍 {f.name.split(" ")[0]}
          </div>
        ))}
      </div>
      {/* Filters */}
      <div style={{ display:"flex",gap:16,marginBottom:20,flexWrap:"wrap" }}>
        <div style={{ flex:1,minWidth:180 }}>
          <label style={{ fontSize:12,fontWeight:600,color:"#64748b",display:"block",marginBottom:4 }}>District</label>
          <select value={filterDistrict} onChange={e => setFilterDistrict(e.target.value)}
            style={{ width:"100%",padding:"10px",borderRadius:8,border:"1.5px solid #e2e8f0",fontSize:13 }}>
            {districts.map(d => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div style={{ flex:1,minWidth:180 }}>
          <label style={{ fontSize:12,fontWeight:600,color:"#64748b",display:"block",marginBottom:4 }}>Sport</label>
          <select value={filterSport} onChange={e => setFilterSport(e.target.value)}
            style={{ width:"100%",padding:"10px",borderRadius:8,border:"1.5px solid #e2e8f0",fontSize:13 }}>
            {sports.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>
      {/* Facility cards */}
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(290px,1fr))",gap:16 }}>
        {filtered.map(f => (
          <div key={f.id} className="card" style={{ padding:20 }}>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12 }}>
              <div>
                <div style={{ fontWeight:700,fontSize:14,color:"var(--navy)",marginBottom:2 }}>{f.name}</div>
                <div style={{ fontSize:12,color:"#94a3b8" }}>📍 {f.address}</div>
              </div>
              <Badge text={f.available ? "Open" : "Full"} color={f.available ? "var(--jade)" : "#dc2626"} bg={f.available ? "var(--jade-xl)" : "#fef2f2"}/>
            </div>
            <Badge text={f.type} color={f.type === "Elite" ? "#7c3aed" : "#0369a1"} bg={f.type === "Elite" ? "#f3e8ff" : "#eff6ff"}/>
            <div style={{ marginTop:12,display:"flex",gap:6,flexWrap:"wrap" }}>
              {f.sports.map(s => <Badge key={s} text={s} color="#64748b" bg="#f1f5f9"/>)}
            </div>
            {f.available && (
              <button className="btn-jade" style={{ marginTop:14,width:"100%",padding:"9px",borderRadius:8,fontWeight:600,fontSize:13,fontFamily:"var(--font-body)" }}>
                Book / Enquire →
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// ── EVENTS PAGE ───────────────────────────────────────────────────────────────
const EventsPage = () => {
  const [registered, setRegistered] = useState([]);
  const [filter, setFilter] = useState("All");

  const levels = ["All","Inter-School","District","Community","School","Open"];
  const filtered = filter === "All" ? EVENTS : EVENTS.filter(e => e.level === filter);

  return (
    <div className="slide-up">
      <div style={{ marginBottom:24 }}>
        <h2 style={{ fontSize:26,color:"var(--navy)",margin:0 }}>Events & Competitions</h2>
        <p style={{ color:"#64748b",marginTop:4 }}>From school sports days to district championships — find your next event</p>
      </div>
      <div style={{ display:"flex",gap:8,flexWrap:"wrap",marginBottom:20 }}>
        {levels.map(l => <button key={l} className={`tab-btn ${filter === l ? "active" : ""}`} onClick={() => setFilter(l)}>{l}</button>)}
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))",gap:18 }}>
        {filtered.map(ev => {
          const pct = Math.round((ev.registered / ev.spots) * 100);
          const isReg = registered.includes(ev.id);
          return (
            <div key={ev.id} className="card" style={{ padding:22 }}>
              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:12 }}>
                <span style={{ fontSize:36 }}>{ev.icon}</span>
                <Badge text={ev.level} color="#7c3aed" bg="#f3e8ff"/>
              </div>
              <div style={{ fontWeight:700,fontSize:15,color:"var(--navy)",marginBottom:4 }}>{ev.title}</div>
              <div style={{ display:"flex",gap:12,fontSize:13,color:"#64748b",marginBottom:14 }}>
                <span>📅 {ev.date}</span>
                <span>📍 {ev.district}</span>
              </div>
              <div style={{ marginBottom:8 }}>
                <div style={{ display:"flex",justifyContent:"space-between",fontSize:12,color:"#94a3b8",marginBottom:4 }}>
                  <span>{ev.registered} / {ev.spots} registered</span>
                  <span style={{ color:pct > 80 ? "#dc2626" : "var(--jade)",fontWeight:700 }}>{pct}% full</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width:`${pct}%`,background:pct > 80 ? "#dc2626" : "var(--jade)" }}/>
                </div>
              </div>
              <button
                onClick={() => setRegistered(r => isReg ? r.filter(x => x !== ev.id) : [...r, ev.id])}
                className={isReg ? "btn-outline" : "btn-jade"}
                style={{ width:"100%",padding:"10px",borderRadius:8,fontWeight:600,fontSize:13,fontFamily:"var(--font-body)",transition:"all .2s" }}>
                {isReg ? "✓ Registered — Cancel" : "Register Now →"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [page, setPage] = useState("home"); // home | login | app
  const [role, setRole] = useState(null);
  const [activeModule, setActiveModule] = useState("dashboard");

  const handleLogin = (r) => {
    if (!r) { setPage("login"); return; }
    setRole(r);
    setPage("app");
    setActiveModule("dashboard");
  };

  const handleLogout = () => { setRole(null); setPage("home"); setActiveModule("dashboard"); };

  const renderModule = () => {
    switch (activeModule) {
      case "dashboard":
        if (role === "student") return <StudentDashboard setActive={setActiveModule}/>;
        if (role === "parent") return <ParentDashboard setActive={setActiveModule}/>;
        if (role === "teacher" || role === "coach") return <TeacherDashboard setActive={setActiveModule}/>;
        if (role === "admin") return <AdminDashboard/>;
        return <StudentDashboard setActive={setActiveModule}/>;
      case "assess": return <FMSAssessment role={role}/>;
      case "tracker": return <ParticipationTracker role={role}/>;
      case "sports": return <SportEngine/>;
      case "planner": return <DevPlanner/>;
      case "wellness": return <WellnessMonitor role={role}/>;
      case "education": return <EducationHub role={role}/>;
      case "facilities": return <FacilityFinder/>;
      case "events": return <EventsPage/>;
      case "settings": return (
        <div className="slide-up">
          <h2 style={{ fontSize:26,color:"var(--navy)" }}>Settings</h2>
          <div className="card" style={{ padding:24 }}>
            <div style={{ fontWeight:700,color:"var(--navy)",marginBottom:16 }}>Admin Controls</div>
            <Alert type="info" message="School and district settings are managed here. Full admin panel available in the production build."/>
          </div>
        </div>
      );
      default: return <StudentDashboard setActive={setActiveModule}/>;
    }
  };

  if (page === "home") return <HomePage onLogin={handleLogin}/>;
  if (page === "login") return <LoginPage onLogin={handleLogin}/>;

  return (
    <div style={{ display:"flex",height:"100vh",overflow:"hidden",background:"var(--bg)" }}>
      <Sidebar role={role} active={activeModule} setActive={setActiveModule} onLogout={handleLogout}/>
      <main style={{ flex:1,overflowY:"auto",padding:"32px 28px" }}>
        {renderModule()}
      </main>
    </div>
  );
}
