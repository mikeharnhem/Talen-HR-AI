import React, { useState, useRef, useEffect } from 'react';

// ============================================================================
// TRANSLATIONS - Volledig NL/EN
// ============================================================================
const T = {
  nl: {
    header: { title: 'AI Talent HR', subtitle: 'Nxt Era Solutions • Recruitment & HR' },
    hero: {
      title: 'AI Talent HR',
      subtitle: 'Intelligente recruitment en HR support — 24/7',
      pillars: ['Sneller Werven', 'Lagere Kosten', 'Betere Matches', '24/7']
    },
    stats: {
      title: 'De Nederlandse Arbeidsmarkt',
      items: [
        { value: '109', label: 'Vacatures per 100 werklozen', desc: 'Krappe arbeidsmarkt' },
        { value: '€4.000+', label: 'Cost per hire', desc: 'Gem. wervingskosten' },
        { value: '62', label: 'Dagen time to hire', desc: 'Gem. doorlooptijd' },
        { value: '50%', label: 'Moeilijk vervulbaar', desc: 'Van alle vacatures' }
      ]
    },
    personas: {
      title: 'Kies uw Rol',
      subtitle: 'Ervaar AI Talent HR vanuit uw perspectief',
      items: [
        { id: 'recruiter', icon: '👩‍💼', title: 'Recruiter', desc: 'Werving & selectie specialist' },
        { id: 'hr-manager', icon: '👨‍💼', title: 'HR Manager', desc: 'Strategisch HR leiderschap' },
        { id: 'hiring-manager', icon: '👩‍💻', title: 'Hiring Manager', desc: 'Teamleider met vacature' },
        { id: 'hr-admin', icon: '👨‍💻', title: 'HR Admin', desc: 'Operationele ondersteuning' }
      ]
    },
    modules: {
      vacancy: { name: 'Vacature Creatie', desc: 'Genereer inclusieve vacatureteksten', color: '#1E3A5F' },
      screening: { name: 'CV Screening', desc: 'Automatische CV-analyse en ranking', color: '#16A085' },
      communication: { name: 'Kandidaat Chat', desc: '24/7 chatbot voor kandidaatvragen', color: '#8E44AD' },
      interview: { name: 'Interview Support', desc: 'Interviewvragen en scorecards genereren', color: '#E67E22' },
      onboarding: { name: 'Onboarding', desc: '30-60-90 dagen onboarding plannen', color: '#E74C3C' },
      analytics: { name: 'Analytics', desc: 'Real-time dashboards en KPI tracking', color: '#3498DB' }
    },
    kpis: [
      { value: '-50%', label: 'Time to Hire' },
      { value: '-30%', label: 'Cost per Hire' },
      { value: '-70%', label: 'Admin Taken' },
      { value: '24/7', label: 'Beschikbaar' }
    ],
    chat: {
      placeholder: 'Typ of spreek uw vraag...',
      send: 'Verstuur',
      listening: 'Luisteren...',
      back: '← Terug',
      examples: 'Voorbeeldvragen',
      export: 'Exporteer Sessie',
      record: 'Opnemen',
      stop: 'Stop'
    },
    footer: 'Part of Nxt Era Solutions',
    login: {
      welcome: 'Welkom',
      button: 'Naar Dashboard →',
      back: '← Andere rol kiezen'
    },
    dashboard: {
      actions: 'Snelle Acties',
      modules: 'Alle Modules',
      logout: 'Uitloggen'
    }
  },
  en: {
    header: { title: 'AI Talent HR', subtitle: 'Nxt Era Solutions • Recruitment & HR' },
    hero: {
      title: 'AI Talent HR',
      subtitle: 'Intelligent recruitment and HR support — 24/7',
      pillars: ['Faster Hiring', 'Lower Costs', 'Better Matches', '24/7']
    },
    stats: {
      title: 'The Dutch Labor Market',
      items: [
        { value: '109', label: 'Vacancies per 100 unemployed', desc: 'Tight labor market' },
        { value: '€4,000+', label: 'Cost per hire', desc: 'Avg. recruitment costs' },
        { value: '62', label: 'Days time to hire', desc: 'Avg. lead time' },
        { value: '50%', label: 'Hard to fill', desc: 'Of all vacancies' }
      ]
    },
    personas: {
      title: 'Choose Your Role',
      subtitle: 'Experience AI Talent HR from your perspective',
      items: [
        { id: 'recruiter', icon: '👩‍💼', title: 'Recruiter', desc: 'Talent acquisition specialist' },
        { id: 'hr-manager', icon: '👨‍💼', title: 'HR Manager', desc: 'Strategic HR leadership' },
        { id: 'hiring-manager', icon: '👩‍💻', title: 'Hiring Manager', desc: 'Team lead with vacancy' },
        { id: 'hr-admin', icon: '👨‍💻', title: 'HR Admin', desc: 'Operational support' }
      ]
    },
    modules: {
      vacancy: { name: 'Job Posting', desc: 'Generate inclusive job descriptions', color: '#1E3A5F' },
      screening: { name: 'CV Screening', desc: 'Automated CV analysis and ranking', color: '#16A085' },
      communication: { name: 'Candidate Chat', desc: '24/7 chatbot for candidate questions', color: '#8E44AD' },
      interview: { name: 'Interview Support', desc: 'Generate interview questions and scorecards', color: '#E67E22' },
      onboarding: { name: 'Onboarding', desc: '30-60-90 day onboarding plans', color: '#E74C3C' },
      analytics: { name: 'Analytics', desc: 'Real-time dashboards and KPI tracking', color: '#3498DB' }
    },
    kpis: [
      { value: '-50%', label: 'Time to Hire' },
      { value: '-30%', label: 'Cost per Hire' },
      { value: '-70%', label: 'Admin Tasks' },
      { value: '24/7', label: 'Available' }
    ],
    chat: {
      placeholder: 'Type or speak your question...',
      send: 'Send',
      listening: 'Listening...',
      back: '← Back',
      examples: 'Example questions',
      export: 'Export Session',
      record: 'Record',
      stop: 'Stop'
    },
    footer: 'Part of Nxt Era Solutions',
    login: {
      welcome: 'Welcome',
      button: 'Go to Dashboard →',
      back: '← Choose different role'
    },
    dashboard: {
      actions: 'Quick Actions',
      modules: 'All Modules',
      logout: 'Logout'
    }
  }
};

// ============================================================================
// PERSONA PROFILES
// ============================================================================
const personaProfiles = {
  recruiter: {
    name: 'Lisa de Vries',
    role: { nl: 'Senior Recruiter', en: 'Senior Recruiter' },
    company: 'TechCorp Nederland',
    avatar: '👩‍💼',
    stats: {
      nl: [
        { value: '12', label: 'Open Vacatures' },
        { value: '47', label: 'Kandidaten' },
        { value: '8', label: 'Gesprekken/week' },
        { value: '3', label: 'Plaatsingen' }
      ],
      en: [
        { value: '12', label: 'Open Vacancies' },
        { value: '47', label: 'Candidates' },
        { value: '8', label: 'Interviews/week' },
        { value: '3', label: 'Placements' }
      ]
    },
    greeting: {
      nl: 'Je hebt 12 openstaande vacatures en 5 interviews deze week.',
      en: 'You have 12 open vacancies and 5 interviews this week.'
    },
    actions: {
      nl: ['Nieuwe vacature', 'CV\'s screenen', 'Interview plannen', 'Kandidaat mailen'],
      en: ['New vacancy', 'Screen CVs', 'Schedule interview', 'Email candidate']
    }
  },
  'hr-manager': {
    name: 'Mark Jansen',
    role: { nl: 'HR Directeur', en: 'HR Director' },
    company: 'TechCorp Nederland',
    avatar: '👨‍💼',
    stats: {
      nl: [
        { value: '8', label: 'Teamleden' },
        { value: '67%', label: 'Budget' },
        { value: '45', label: 'Dagen TTH' },
        { value: '€3.2K', label: 'Cost/Hire' }
      ],
      en: [
        { value: '8', label: 'Team Members' },
        { value: '67%', label: 'Budget' },
        { value: '45', label: 'Days TTH' },
        { value: '€3.2K', label: 'Cost/Hire' }
      ]
    },
    greeting: {
      nl: 'Je team heeft deze maand 15% sneller geworven dan vorige maand.',
      en: 'Your team recruited 15% faster this month than last month.'
    },
    actions: {
      nl: ['Dashboard', 'Maandrapport', 'Compliance', 'Team stats'],
      en: ['Dashboard', 'Monthly report', 'Compliance', 'Team stats']
    }
  },
  'hiring-manager': {
    name: 'Sandra Bakker',
    role: { nl: 'Engineering Lead', en: 'Engineering Lead' },
    company: 'TechCorp Nederland',
    avatar: '👩‍💻',
    stats: {
      nl: [
        { value: '3', label: 'Open Rollen' },
        { value: '8', label: 'Shortlist' },
        { value: '4', label: 'Interviews' },
        { value: '12', label: 'Teamleden' }
      ],
      en: [
        { value: '3', label: 'Open Roles' },
        { value: '8', label: 'Shortlist' },
        { value: '4', label: 'Interviews' },
        { value: '12', label: 'Team Size' }
      ]
    },
    greeting: {
      nl: 'Er staan 4 interviews gepland voor je Senior Developer positie.',
      en: 'You have 4 interviews scheduled for your Senior Developer position.'
    },
    actions: {
      nl: ['Interviewvragen', 'Kandidaten', 'Scorecard', 'Onboarding'],
      en: ['Interview questions', 'Candidates', 'Scorecard', 'Onboarding']
    }
  },
  'hr-admin': {
    name: 'Pieter van Dijk',
    role: { nl: 'HR Coördinator', en: 'HR Coordinator' },
    company: 'TechCorp Nederland',
    avatar: '👨‍💻',
    stats: {
      nl: [
        { value: '4', label: 'Nieuwe Starters' },
        { value: '2', label: 'Contracten' },
        { value: '6', label: 'Onboarding' },
        { value: '12', label: 'Taken' }
      ],
      en: [
        { value: '4', label: 'New Starters' },
        { value: '2', label: 'Contracts' },
        { value: '6', label: 'Onboarding' },
        { value: '12', label: 'Tasks' }
      ]
    },
    greeting: {
      nl: 'Er zijn 2 contracten klaar voor verzending en 4 nieuwe starters.',
      en: 'There are 2 contracts ready to send and 4 new starters.'
    },
    actions: {
      nl: ['Welkomstmail', 'Contract', 'Checklist', 'Status update'],
      en: ['Welcome email', 'Contract', 'Checklist', 'Status update']
    }
  }
};

// ============================================================================
// AI RESPONSES
// ============================================================================
const aiResponses = {
  nl: {
    vacancy: `**Vacature: Software Developer** 📝

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**🏢 Over ons**
Wij zijn een innovatief tech bedrijf dat impact maakt met schaalbare software oplossingen.

**💼 Wat ga je doen?**
• Ontwikkelen van schaalbare web applicaties
• Samenwerken in cross-functionele Agile teams
• Code reviews uitvoeren en kennis delen

**🎯 Wat vragen wij?**
• 3+ jaar ervaring met JavaScript/TypeScript
• Ervaring met React, Vue of Angular
• HBO/WO werk- en denkniveau

**🎁 Wat bieden wij?**
• Salaris: €4.000 - €5.500 bruto/maand
• 25 vakantiedagen + 5 extra
• Hybride werken (3 dagen thuis)
• Opleidingsbudget €2.000/jaar

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✅ **SEO Score:** 94/100
✅ **Inclusiviteit:** 92/100`,
    screening: `**CV Analyse Rapport** 🔍

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Kandidaat:** [Geanonimiseerd - Blind Recruitment]

**✅ Sterke punten:**
• Relevante werkervaring: 4+ jaar
• Technische skills matchen 82%
• Certificeringen: AWS, Scrum Master

**⚠️ Aandachtspunten:**
• Gap van 6 maanden in 2022
• Geen ervaring met tool X

**📊 Match Score: 78%**

**Aanbeveling:** ✅ Uitnodigen voor gesprek`,
    communication: `**Uitnodiging Gesprek** ✉️

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Beste [Voornaam],

Bedankt voor je sollicitatie. Graag nodigen we je uit:

📅 **Datum:** [Datum]
🕐 **Tijd:** [Tijd]
📍 **Locatie:** [Adres/Teams]

Het gesprek duurt 45 minuten.

Met vriendelijke groet`,
    interview: `**STAR Interviewvragen** 🎯

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**1. Conflictresolutie**
"Beschrijf een situatie waarin u een conflict binnen uw team moest oplossen."

**2. Leiderschap**
"Vertel over een keer dat u een project leidde onder druk."

**3. Probleemoplossing**
"Geef een voorbeeld van een complex probleem dat u hebt opgelost."

📋 **Scorecard gegenereerd**`,
    onboarding: `**30-60-90 Dagen Plan** 🚀

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**📅 EERSTE 30 DAGEN — LEREN**
□ Welkom, rondleiding, IT-setup
□ Kennismaken team
□ Systemen en processen leren

**📅 DAG 30-60 — BIJDRAGEN**
□ Zelfstandig taken uitvoeren
□ Eerste project afronden

**📅 DAG 60-90 — IMPACT**
□ Volledig zelfstandig werken
□ Eigen projecten initiëren`,
    analytics: `**Recruitment Analytics** 📊

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Time to Hire:** 45 dagen (benchmark: 62)
✅ 27% sneller dan gemiddeld

**Cost per Hire:** €3.200 (benchmark: €4.000)
✅ 20% onder benchmark

**Conversion Rate:** 12% (gem: 8%)
✅ Goede funnel performance`,
    default: `Welkom! Ik help u met vacatures, screening, interviews en meer. Wat kan ik voor u doen?`
  },
  en: {
    vacancy: `**Job Posting: Software Developer** 📝

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**🏢 About Us**
We are an innovative tech company making impact with scalable software solutions.

**💼 What You'll Do**
• Develop scalable web applications
• Collaborate in cross-functional Agile teams
• Conduct code reviews and share knowledge

**🎯 Requirements**
• 3+ years JavaScript/TypeScript experience
• Experience with React, Vue or Angular
• Bachelor's degree or equivalent

**🎁 What We Offer**
• Salary: €4,000 - €5,500 gross/month
• 25 vacation days + 5 extra
• Hybrid working (3 days remote)
• Training budget €2,000/year

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✅ **SEO Score:** 94/100
✅ **Inclusivity:** 92/100`,
    screening: `**CV Analysis Report** 🔍

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Candidate:** [Anonymized - Blind Recruitment]

**✅ Strengths:**
• Relevant experience: 4+ years
• Technical skills match 82%
• Certifications: AWS, Scrum Master

**⚠️ Points of Attention:**
• 6-month gap in 2022
• No experience with tool X

**📊 Match Score: 78%**

**Recommendation:** ✅ Invite for interview`,
    communication: `**Interview Invitation** ✉️

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Dear [First name],

Thank you for your application. We'd like to invite you:

📅 **Date:** [Date]
🕐 **Time:** [Time]
📍 **Location:** [Address/Teams]

The interview will take 45 minutes.

Kind regards`,
    interview: `**STAR Interview Questions** 🎯

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**1. Conflict Resolution**
"Describe a situation where you had to resolve a team conflict."

**2. Leadership**
"Tell about a time you led a project under pressure."

**3. Problem Solving**
"Give an example of a complex problem you solved."

📋 **Scorecard generated**`,
    onboarding: `**30-60-90 Day Plan** 🚀

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**📅 FIRST 30 DAYS — LEARN**
□ Welcome, tour, IT setup
□ Meet the team
□ Learn systems and processes

**📅 DAY 30-60 — CONTRIBUTE**
□ Execute tasks independently
□ Complete first project

**📅 DAY 60-90 — IMPACT**
□ Work fully independently
□ Initiate own projects`,
    analytics: `**Recruitment Analytics** 📊

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Time to Hire:** 45 days (benchmark: 62)
✅ 27% faster than average

**Cost per Hire:** €3,200 (benchmark: €4,000)
✅ 20% below benchmark

**Conversion Rate:** 12% (avg: 8%)
✅ Good funnel performance`,
    default: `Welcome! I help with job postings, screening, interviews and more. How can I help?`
  }
};

const examples = {
  nl: {
    vacancy: ['Schrijf Software Developer vacature', 'Inclusieve vacaturetekst', 'Vacature met salaris'],
    screening: ['Analyseer dit CV', 'Top 5 kandidaten ranken', 'Red flags identificeren'],
    communication: ['Uitnodiging gesprek', 'Afwijzingsmail', 'Follow-up bericht'],
    interview: ['STAR-vragen leiderschap', 'Technische vragen', 'Scorecard maken'],
    onboarding: ['30-60-90 dagen plan', 'Onboarding checklist', 'Welkomstmail'],
    analytics: ['Time to hire rapport', 'Cost per hire analyse', 'Funnel rapport']
  },
  en: {
    vacancy: ['Write Software Developer job post', 'Inclusive job posting', 'Job ad with salary'],
    screening: ['Analyze this CV', 'Rank top 5 candidates', 'Identify red flags'],
    communication: ['Interview invitation', 'Rejection email', 'Follow-up message'],
    interview: ['STAR leadership questions', 'Technical questions', 'Create scorecard'],
    onboarding: ['30-60-90 day plan', 'Onboarding checklist', 'Welcome email'],
    analytics: ['Time to hire report', 'Cost per hire analysis', 'Funnel report']
  }
};

// ============================================================================
// MAIN APP
// ============================================================================
export default function App() {
  const [lang, setLang] = useState('nl');
  const [view, setView] = useState('landing');
  const [activeModule, setActiveModule] = useState(null);
  const [activePersona, setActivePersona] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [listening, setListening] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [history, setHistory] = useState([]);
  
  const chatEndRef = useRef(null);
  const recognitionRef = useRef(null);
  
  const t = T[lang];
  
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  // Speech recognition setup
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SR();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.onresult = (e) => {
        setInput(e.results[0][0].transcript);
        setListening(false);
      };
      recognitionRef.current.onerror = () => setListening(false);
      recognitionRef.current.onend = () => setListening(false);
    }
  }, []);
  
  const toggleListening = () => {
    if (!recognitionRef.current) return;
    if (listening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.lang = lang === 'nl' ? 'nl-NL' : 'en-US';
      recognitionRef.current.start();
      setListening(true);
    }
  };
  
  const selectPersona = (id) => {
    setActivePersona(id);
    setView('login');
  };
  
  const enterDashboard = () => setView('dashboard');
  
  const startModule = (moduleId) => {
    setActiveModule(moduleId);
    setMessages([{ type: 'ai', text: aiResponses[lang][moduleId] || aiResponses[lang].default }]);
    setView('chat');
  };
  
  const sendMessage = (text) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { type: 'user', text }]);
    setInput('');
    setIsTyping(true);
    
    if (!history.includes(text.substring(0, 25))) {
      setHistory(prev => [text.substring(0, 25), ...prev].slice(0, 5));
    }
    
    setTimeout(() => {
      const response = aiResponses[lang][activeModule] || aiResponses[lang].default;
      setMessages(prev => [...prev, { type: 'ai', text: response }]);
      setIsTyping(false);
    }, 1500);
  };
  
  const exportSession = () => {
    const p = activePersona ? personaProfiles[activePersona] : null;
    let content = `# AI Talent HR - Sessie Rapport\n\n`;
    content += `**Datum:** ${new Date().toLocaleDateString()}\n`;
    content += `**Gebruiker:** ${p ? p.name : 'Guest'}\n`;
    content += `**Module:** ${activeModule ? t.modules[activeModule]?.name : '-'}\n\n`;
    content += `---\n\n## Conversatie\n\n`;
    messages.forEach(msg => {
      content += `**${msg.type === 'user' ? (p?.name || 'User') : 'AI'}:**\n${msg.text}\n\n`;
    });
    
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai-talent-hr-session-${Date.now()}.md`;
    a.click();
  };
  
  const p = activePersona ? personaProfiles[activePersona] : null;
  const moduleList = Object.entries(t.modules);

  // ============================================================================
  // LANDING PAGE
  // ============================================================================
  if (view === 'landing') return (
    <div style={styles.app}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.logo}>
            <span style={styles.logoText}>{t.header.title}</span>
            <span style={styles.logoSub}>{t.header.subtitle}</span>
          </div>
          <div style={styles.langToggle}>
            <button onClick={() => setLang('nl')} style={{...styles.langBtn, ...(lang === 'nl' ? styles.langBtnActive : {})}}>NL</button>
            <button onClick={() => setLang('en')} style={{...styles.langBtn, ...(lang === 'en' ? styles.langBtnActive : {})}}>EN</button>
          </div>
        </div>
      </header>
      
      {/* Hero */}
      <section style={styles.hero}>
        <h1 style={styles.heroTitle}>{t.hero.title}</h1>
        <p style={styles.heroSubtitle}>{t.hero.subtitle}</p>
        <div style={styles.pillars}>
          {t.hero.pillars.map((p, i) => (
            <span key={i} style={styles.pillar}>{p}</span>
          ))}
        </div>
      </section>
      
      {/* Modules Grid */}
      <section style={styles.modulesSection}>
        <div style={styles.modulesGrid}>
          {moduleList.map(([id, mod]) => (
            <div key={id} style={{...styles.moduleCard, borderLeftColor: mod.color}} onClick={() => startModule(id)}>
              <h3 style={styles.moduleTitle}>{mod.name}</h3>
              <p style={styles.moduleDesc}>{mod.desc}</p>
              <div style={{...styles.moduleBar, backgroundColor: mod.color}} />
            </div>
          ))}
        </div>
      </section>
      
      {/* Stats */}
      <section style={styles.statsSection}>
        <h2 style={styles.sectionTitle}>{t.stats.title}</h2>
        <div style={styles.statsGrid}>
          {t.stats.items.map((s, i) => (
            <div key={i} style={styles.statCard}>
              <div style={styles.statValue}>{s.value}</div>
              <div style={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Personas */}
      <section style={styles.personasSection}>
        <h2 style={styles.sectionTitle}>{t.personas.title}</h2>
        <p style={styles.sectionSubtitle}>{t.personas.subtitle}</p>
        <div style={styles.personasGrid}>
          {t.personas.items.map((persona) => (
            <div key={persona.id} style={styles.personaCard} onClick={() => selectPersona(persona.id)}>
              <span style={styles.personaIcon}>{persona.icon}</span>
              <h3 style={styles.personaTitle}>{persona.title}</h3>
              <p style={styles.personaDesc}>{persona.desc}</p>
            </div>
          ))}
        </div>
      </section>
      
      {/* KPIs */}
      <section style={styles.kpiSection}>
        <div style={styles.kpiGrid}>
          {t.kpis.map((k, i) => (
            <div key={i} style={styles.kpiCard}>
              <div style={styles.kpiValue}>{k.value}</div>
              <div style={styles.kpiLabel}>{k.label}</div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Footer */}
      <footer style={styles.footer}>
        <span style={styles.footerUrl}>ai-talent-hr.netlify.app</span>
        <span>{t.footer}</span>
      </footer>
    </div>
  );
  
  // ============================================================================
  // LOGIN
  // ============================================================================
  if (view === 'login') return (
    <div style={styles.loginContainer}>
      <div style={styles.loginCard}>
        <div style={styles.loginAvatar}>{p.avatar}</div>
        <h2 style={styles.loginName}>{p.name}</h2>
        <p style={styles.loginRole}>{p.role[lang]}</p>
        <p style={styles.loginCompany}>{p.company}</p>
        <div style={styles.loginDivider} />
        <p style={styles.loginGreeting}>{p.greeting[lang]}</p>
        <button style={styles.loginButton} onClick={enterDashboard}>{t.login.button}</button>
        <button style={styles.loginBack} onClick={() => setView('landing')}>{t.login.back}</button>
      </div>
    </div>
  );
  
  // ============================================================================
  // DASHBOARD
  // ============================================================================
  if (view === 'dashboard') return (
    <div style={styles.app}>
      <header style={styles.dashHeader}>
        <div style={styles.dashUser}>
          <span style={styles.dashAvatar}>{p.avatar}</span>
          <div>
            <div style={styles.dashName}>{p.name}</div>
            <div style={styles.dashRole}>{p.role[lang]} • {p.company}</div>
          </div>
        </div>
        <div style={styles.dashActions}>
          <button onClick={() => setIsRecording(!isRecording)} style={{...styles.recordBtn, ...(isRecording ? styles.recordBtnActive : {})}}>
            {isRecording ? '⏹️' : '🎙️'} {isRecording ? t.chat.stop : t.chat.record}
          </button>
          <button onClick={() => setLang(lang === 'nl' ? 'en' : 'nl')} style={styles.dashBtn}>{lang.toUpperCase()}</button>
          <button onClick={() => { setActivePersona(null); setView('landing'); }} style={styles.dashBtn}>{t.dashboard.logout}</button>
        </div>
      </header>
      
      <main style={styles.dashMain}>
        {/* Stats */}
        <div style={styles.dashStats}>
          {p.stats[lang].map((s, i) => (
            <div key={i} style={styles.dashStatCard}>
              <div style={styles.dashStatValue}>{s.value}</div>
              <div style={styles.dashStatLabel}>{s.label}</div>
            </div>
          ))}
        </div>
        
        {/* Quick Actions */}
        <h3 style={styles.dashSectionTitle}>⚡ {t.dashboard.actions}</h3>
        <div style={styles.quickActions}>
          {p.actions[lang].map((action, i) => (
            <button key={i} onClick={() => startModule(moduleList[i][0])} style={styles.quickActionBtn}>{action}</button>
          ))}
        </div>
        
        {/* Modules */}
        <h3 style={styles.dashSectionTitle}>📦 {t.dashboard.modules}</h3>
        <div style={styles.dashModules}>
          {moduleList.map(([id, mod]) => (
            <button key={id} onClick={() => startModule(id)} style={{...styles.dashModuleBtn, borderBottomColor: mod.color}}>
              <span style={styles.dashModuleName}>{mod.name}</span>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
  
  // ============================================================================
  // CHAT
  // ============================================================================
  if (view === 'chat') return (
    <div style={styles.chatContainer}>
      <aside style={styles.chatSidebar}>
        <button onClick={() => setView(activePersona ? 'dashboard' : 'landing')} style={styles.backBtn}>{t.chat.back}</button>
        
        {p && (
          <div style={styles.sidebarUser}>
            <span style={styles.sidebarAvatar}>{p.avatar}</span>
            <div>
              <div style={styles.sidebarName}>{p.name}</div>
              <div style={styles.sidebarRole}>{p.role[lang]}</div>
            </div>
          </div>
        )}
        
        <button onClick={() => setIsRecording(!isRecording)} style={{...styles.sidebarRecordBtn, ...(isRecording ? styles.recordBtnActive : {})}}>
          {isRecording ? '⏹️ ' + t.chat.stop : '🎙️ ' + t.chat.record}
        </button>
        
        <div style={styles.sidebarModule}>
          <span style={styles.sidebarModuleName}>{activeModule ? t.modules[activeModule]?.name : 'AI Talent HR'}</span>
        </div>
        
        <div style={styles.sidebarSection}>
          <div style={styles.sidebarLabel}>{t.chat.examples}</div>
          {(examples[lang][activeModule] || []).map((ex, i) => (
            <button key={i} onClick={() => sendMessage(ex)} style={styles.exampleBtn}>{ex}</button>
          ))}
        </div>
        
        <div style={styles.sidebarSection}>
          <div style={styles.sidebarLabel}>Modules</div>
          <div style={styles.moduleQuickSwitch}>
            {moduleList.map(([id, mod]) => (
              <button key={id} onClick={() => startModule(id)} style={{...styles.moduleQuickBtn, ...(id === activeModule ? styles.moduleQuickBtnActive : {})}}>
                {mod.name.charAt(0)}
              </button>
            ))}
          </div>
        </div>
        
        {messages.length > 0 && (
          <button onClick={exportSession} style={styles.exportBtn}>📄 {t.chat.export}</button>
        )}
      </aside>
      
      <main style={styles.chatMain}>
        <div style={styles.chatMessages}>
          {messages.map((msg, i) => (
            <div key={i} style={{...styles.message, ...(msg.type === 'user' ? styles.messageUser : styles.messageAI)}}>
              <div style={{...styles.avatar, ...(msg.type === 'user' ? styles.avatarUser : styles.avatarAI)}}>
                {msg.type === 'user' ? '👤' : '🤖'}
              </div>
              <div style={{...styles.bubble, ...(msg.type === 'user' ? styles.bubbleUser : styles.bubbleAI)}}>
                {msg.text.split('\n').map((line, j) => <div key={j}>{line || '\u00A0'}</div>)}
              </div>
            </div>
          ))}
          {isTyping && (
            <div style={{...styles.message, ...styles.messageAI}}>
              <div style={{...styles.avatar, ...styles.avatarAI}}>🤖</div>
              <div style={{...styles.bubble, ...styles.bubbleAI}}>...</div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>
        
        <form onSubmit={e => { e.preventDefault(); sendMessage(input); }} style={styles.chatInputForm}>
          <button type="button" onClick={toggleListening} style={{...styles.micBtn, ...(listening ? styles.micBtnActive : {})}}>🎤</button>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder={listening ? t.chat.listening : t.chat.placeholder}
            style={{...styles.chatInput, ...(listening ? styles.chatInputListening : {})}}
          />
          <button type="submit" style={styles.sendBtn}>{t.chat.send}</button>
        </form>
      </main>
    </div>
  );
  
  return null;
}

// ============================================================================
// STYLES
// ============================================================================
const styles = {
  app: { fontFamily: "'Segoe UI', -apple-system, sans-serif", minHeight: '100vh', background: '#f5f5f5' },
  
  // Header
  header: { background: '#1E3A5F', padding: '0 24px' },
  headerContent: { maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 60 },
  logo: { display: 'flex', alignItems: 'baseline', gap: 16 },
  logoText: { color: 'white', fontWeight: 700, fontSize: '1.3rem' },
  logoSub: { color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' },
  langToggle: { display: 'flex', gap: 4 },
  langBtn: { padding: '6px 12px', border: 'none', borderRadius: 4, background: 'transparent', color: 'rgba(255,255,255,0.7)', cursor: 'pointer', fontSize: '0.85rem' },
  langBtnActive: { background: '#8E44AD', color: 'white' },
  
  // Hero
  hero: { background: 'linear-gradient(135deg, #8E44AD 0%, #9B59B6 100%)', padding: '48px 24px', textAlign: 'center', color: 'white' },
  heroTitle: { fontSize: '2.5rem', fontWeight: 700, marginBottom: 8 },
  heroSubtitle: { fontSize: '1.1rem', opacity: 0.9, marginBottom: 24 },
  pillars: { display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' },
  pillar: { padding: '8px 20px', background: 'rgba(255,255,255,0.15)', borderRadius: 20, fontSize: '0.9rem' },
  
  // Modules
  modulesSection: { padding: '40px 24px', maxWidth: 1000, margin: '0 auto' },
  modulesGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 },
  moduleCard: { background: 'white', borderRadius: 8, padding: 24, borderLeft: '4px solid', cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s' },
  moduleTitle: { fontSize: '1.1rem', fontWeight: 600, color: '#1E3A5F', marginBottom: 8 },
  moduleDesc: { fontSize: '0.85rem', color: '#666', marginBottom: 16, lineHeight: 1.4 },
  moduleBar: { width: 40, height: 4, borderRadius: 2 },
  
  // Stats
  statsSection: { padding: '40px 24px', background: '#fff', textAlign: 'center' },
  sectionTitle: { fontSize: '1.5rem', color: '#1E3A5F', marginBottom: 8 },
  sectionSubtitle: { color: '#666', marginBottom: 32 },
  statsGrid: { display: 'flex', justifyContent: 'center', gap: 40, flexWrap: 'wrap', maxWidth: 800, margin: '0 auto' },
  statCard: { textAlign: 'center' },
  statValue: { fontSize: '2rem', fontWeight: 700, color: '#8E44AD' },
  statLabel: { fontSize: '0.85rem', color: '#666' },
  
  // Personas
  personasSection: { padding: '40px 24px', maxWidth: 1000, margin: '0 auto', textAlign: 'center' },
  personasGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 },
  personaCard: { background: 'white', borderRadius: 12, padding: 24, cursor: 'pointer', boxShadow: '0 2px 10px rgba(0,0,0,0.08)', transition: 'transform 0.2s' },
  personaIcon: { fontSize: '2.5rem', display: 'block', marginBottom: 12 },
  personaTitle: { fontSize: '1rem', color: '#1E3A5F', marginBottom: 4 },
  personaDesc: { fontSize: '0.8rem', color: '#888' },
  
  // KPIs
  kpiSection: { padding: '40px 24px', background: '#1E3A5F' },
  kpiGrid: { display: 'flex', justifyContent: 'center', gap: 40, maxWidth: 800, margin: '0 auto' },
  kpiCard: { textAlign: 'center', color: 'white' },
  kpiValue: { fontSize: '1.8rem', fontWeight: 700 },
  kpiLabel: { fontSize: '0.85rem', opacity: 0.8 },
  
  // Footer
  footer: { padding: '16px 24px', display: 'flex', justifyContent: 'space-between', color: '#666', fontSize: '0.85rem' },
  footerUrl: { color: '#8E44AD', fontWeight: 500 },
  
  // Login
  loginContainer: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #1E3A5F, #8E44AD)', padding: 24 },
  loginCard: { background: 'white', borderRadius: 20, padding: 40, textAlign: 'center', maxWidth: 380, width: '100%' },
  loginAvatar: { fontSize: '3.5rem', marginBottom: 12 },
  loginName: { fontSize: '1.5rem', color: '#1E3A5F', marginBottom: 4 },
  loginRole: { color: '#8E44AD', fontWeight: 500, marginBottom: 4 },
  loginCompany: { color: '#888', fontSize: '0.9rem' },
  loginDivider: { height: 1, background: '#eee', margin: '20px 0' },
  loginGreeting: { color: '#555', lineHeight: 1.5, marginBottom: 24 },
  loginButton: { width: '100%', padding: 14, background: 'linear-gradient(135deg, #8E44AD, #9B59B6)', border: 'none', borderRadius: 10, color: 'white', fontSize: '1rem', fontWeight: 600, cursor: 'pointer', marginBottom: 12 },
  loginBack: { background: 'none', border: 'none', color: '#888', cursor: 'pointer', fontSize: '0.9rem' },
  
  // Dashboard
  dashHeader: { background: 'linear-gradient(135deg, #1E3A5F, #2C3E50)', padding: 20, color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  dashUser: { display: 'flex', alignItems: 'center', gap: 12 },
  dashAvatar: { fontSize: '2rem' },
  dashName: { fontWeight: 600 },
  dashRole: { fontSize: '0.85rem', opacity: 0.8 },
  dashActions: { display: 'flex', gap: 8 },
  dashBtn: { padding: '8px 16px', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: 8, color: 'white', cursor: 'pointer' },
  recordBtn: { padding: '8px 16px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 8, color: 'white', cursor: 'pointer' },
  recordBtnActive: { background: '#E74C3C', borderColor: '#E74C3C' },
  dashMain: { maxWidth: 1000, margin: '0 auto', padding: 24 },
  dashStats: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 },
  dashStatCard: { background: 'white', borderRadius: 12, padding: 20, textAlign: 'center' },
  dashStatValue: { fontSize: '1.8rem', fontWeight: 700, color: '#8E44AD' },
  dashStatLabel: { fontSize: '0.8rem', color: '#666' },
  dashSectionTitle: { fontSize: '1rem', color: '#1E3A5F', marginBottom: 12 },
  quickActions: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 32 },
  quickActionBtn: { padding: 14, background: 'linear-gradient(135deg, #8E44AD, #9B59B6)', border: 'none', borderRadius: 10, color: 'white', fontWeight: 500, cursor: 'pointer' },
  dashModules: { display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12 },
  dashModuleBtn: { padding: 14, background: 'white', border: 'none', borderRadius: 10, borderBottom: '3px solid', cursor: 'pointer' },
  dashModuleName: { fontSize: '0.75rem', color: '#333' },
  
  // Chat
  chatContainer: { display: 'grid', gridTemplateColumns: '280px 1fr', height: '100vh', fontFamily: "'Segoe UI', sans-serif" },
  chatSidebar: { background: 'linear-gradient(180deg, #1E3A5F, #2C3E50)', padding: 16, display: 'flex', flexDirection: 'column', gap: 12, color: 'white', overflowY: 'auto' },
  backBtn: { background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: 8, padding: 10, color: 'white', cursor: 'pointer', textAlign: 'left' },
  sidebarUser: { background: 'rgba(255,255,255,0.05)', borderRadius: 10, padding: 12, display: 'flex', alignItems: 'center', gap: 10 },
  sidebarAvatar: { fontSize: '1.5rem' },
  sidebarName: { fontWeight: 600, fontSize: '0.9rem' },
  sidebarRole: { fontSize: '0.75rem', opacity: 0.7 },
  sidebarRecordBtn: { padding: 10, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 8, color: 'white', cursor: 'pointer' },
  sidebarModule: { background: 'rgba(255,255,255,0.1)', borderRadius: 10, padding: 12 },
  sidebarModuleName: { fontWeight: 600 },
  sidebarSection: { display: 'flex', flexDirection: 'column', gap: 6 },
  sidebarLabel: { fontSize: '0.7rem', opacity: 0.6, textTransform: 'uppercase', letterSpacing: 1 },
  exampleBtn: { background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 6, padding: 8, color: 'white', textAlign: 'left', cursor: 'pointer', fontSize: '0.8rem' },
  moduleQuickSwitch: { display: 'flex', gap: 6, flexWrap: 'wrap' },
  moduleQuickBtn: { width: 32, height: 32, borderRadius: 8, border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.05)', color: 'white', cursor: 'pointer', fontSize: '0.8rem' },
  moduleQuickBtnActive: { background: '#8E44AD', borderColor: '#8E44AD' },
  exportBtn: { marginTop: 'auto', padding: 12, background: 'linear-gradient(135deg, #8E44AD, #9B59B6)', border: 'none', borderRadius: 8, color: 'white', cursor: 'pointer', fontWeight: 500 },
  
  chatMain: { display: 'flex', flexDirection: 'column', background: '#f5f5f5' },
  chatMessages: { flex: 1, overflowY: 'auto', padding: 20 },
  message: { display: 'flex', gap: 10, marginBottom: 12 },
  messageUser: { flexDirection: 'row-reverse' },
  messageAI: {},
  avatar: { width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  avatarUser: { background: 'linear-gradient(135deg, #8E44AD, #9B59B6)' },
  avatarAI: { background: '#ddd' },
  bubble: { maxWidth: '70%', padding: 14, borderRadius: 14, lineHeight: 1.5, fontSize: '0.9rem' },
  bubbleUser: { background: 'linear-gradient(135deg, #8E44AD, #9B59B6)', color: 'white' },
  bubbleAI: { background: 'white', color: '#333' },
  
  chatInputForm: { display: 'flex', gap: 10, padding: 16, background: 'white', borderTop: '1px solid #eee' },
  micBtn: { width: 44, height: 44, borderRadius: '50%', border: 'none', background: 'linear-gradient(135deg, #1E3A5F, #8E44AD)', color: 'white', fontSize: '1.1rem', cursor: 'pointer' },
  micBtnActive: { background: '#E74C3C' },
  chatInput: { flex: 1, padding: '12px 16px', border: '2px solid #eee', borderRadius: 10, fontSize: '0.95rem', outline: 'none' },
  chatInputListening: { borderColor: '#E74C3C', background: '#fff5f5' },
  sendBtn: { padding: '12px 24px', background: 'linear-gradient(135deg, #1E3A5F, #8E44AD)', border: 'none', borderRadius: 10, color: 'white', fontWeight: 600, cursor: 'pointer' }
};
