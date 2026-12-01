"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Download, BrainCircuit, Code2, Database, Sparkles, Trophy, GraduationCap, FileText } from "lucide-react";
import Navbar from "@/components/Navbar";
const Scene = dynamic(() => import("@/components/Scene"), { ssr: false });

const projects = [
  {
    number:"01", title:"NeuroLearn — AI Tutor for Students with Learning Disabilities",
    tag:"AI · Computer Vision · Assistive Technology",
    desc:"A Flask AI platform with seven modules: gesture-to-voice (ASL), eye-blink detection, speech recognition, emotion detection, autism prediction, cognitive games and a progress dashboard. Reached 92% speech, 88% emotion and 85% gesture accuracy with response latency under 200 ms, and a 40% engagement lift in pilot testing.",
    tech:["Python","Flask","OpenCV","TensorFlow","CNN","MediaPipe","Speech Recognition"],
    badge:"🏆 Best Final Year Project · 1st Place, CBIT 2025-26",
    github:"https://github.com/dhananjayg-ai"
  },
  {
    number:"02", title:"Career Learning Roadmap Generator",
    tag:"Machine Learning · Recommendation",
    desc:"Designed an ML recommendation engine that uses 10+ student skill signals to generate personalised, goal-aligned career roadmaps instead of one-size-fits-all guidance.",
    tech:["Python","Flask","Scikit-learn","Pandas","ML Recommendation"],
    github:"https://github.com/dhananjayg-ai"
  },
  {
    number:"03", title:"Intelligent Crime Management and Analysis System",
    tag:"Data Analytics · ML",
    desc:"A centralised ML system that replaces manual crime-record handling. Processes 1,000+ records with automated SQL pattern analysis and dashboards that surface trends manual review could not see.",
    tech:["Python","Flask","MySQL","Pandas","NumPy","Matplotlib","SQL"],
    github:"https://github.com/dhananjayg-ai"
  }
];
const skillGroups = [
  {icon:BrainCircuit,title:"AI, ML & Deep Learning",items:["Scikit-learn","TensorFlow","PyTorch","OpenCV","NLP","Deep Learning","CNN","MediaPipe","LangChain","Prompt Engineering"]},
  {icon:Code2,title:"Programming & Development",items:["Python","SQL","Java","C","Flask","Streamlit","Git","GitHub","Jupyter","VS Code","Linux"]},
  {icon:Database,title:"Data, Visualisation & Databases",items:["Pandas","NumPy","Statistics","EDA","Feature Engineering","Data Wrangling","Power BI","Tableau","Matplotlib","Seaborn","MySQL","MongoDB","NoSQL"]},
  {icon:Sparkles,title:"Generative AI & APIs",items:["OpenAI GPT","Cohere API","LangChain","Prompt Engineering"]}
];
const stats = [
  {value:"50,000+",label:"rows of data cleaned & preprocessed"},
  {value:"55%",label:"improvement in data accuracy"},
  {value:"~6 hrs",label:"manual reporting saved per week"},
  {value:"2×",label:"1st place: HackHive 2025 & Best Final Year Project"}
];
const fade = { hidden:{opacity:0,y:24}, show:{opacity:1,y:0,transition:{duration:.65}} };
export default function Home() {
  return <main className="overflow-hidden">
    <Navbar />
    <section id="home" className="relative flex min-h-screen items-center px-5 pt-24">
      <div className="grid-bg absolute inset-0" />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-[1.05fr_.95fr]">
        <motion.div initial="hidden" animate="show" variants={fade} className="relative z-10 py-20">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-electric/25 bg-electric/5 px-4 py-2 text-xs text-electric"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400"/> AI/ML · DATA ANALYTICS · SOFTWARE</div>
          <p className="section-kicker mb-4">Hello, I'm</p>
          <h1 className="text-5xl font-black leading-[1.04] tracking-tight sm:text-7xl">Dhananjaya <span className="gradient-text">G.</span></h1>
          <h2 className="mt-5 text-xl font-semibold text-slate-200 sm:text-2xl">Data Analyst <span className="text-electric">|</span> AI/ML Engineer</h2>
          <p className="mt-6 max-w-xl leading-8 text-slate-400">Artificial Intelligence and Machine Learning graduate with practical experience in machine learning, data science, Python programming and web application development. I enjoy solving real problems through data, intelligent systems and useful software.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-full bg-electric px-6 py-3 font-bold text-ink transition hover:scale-105">Explore my work <ArrowUpRight className="ml-2 inline" size={17}/></a>
            <a href="/Dhananjaya_G_Resume.pdf" download className="rounded-full border border-white/15 px-6 py-3 text-white transition hover:border-electric/60 hover:text-electric"><Download className="mr-2 inline" size={17}/> Download CV</a>
          </div>
          <div className="mt-9 flex gap-5 text-slate-400"><a aria-label="GitHub" href="https://github.com/dhananjayg-ai" target="_blank" rel="noreferrer" className="hover:text-electric"><Github/></a><a aria-label="LinkedIn" href="https://linkedin.com/in/dhananjaya-g-b25b3a279/" target="_blank" rel="noreferrer" className="hover:text-electric"><Linkedin/></a><a aria-label="Email" href="mailto:dhananjaydhananjay858@gmail.com" className="hover:text-electric"><Mail/></a></div>
          <p className="mt-4 text-xs text-slate-500">Bengaluru, Karnataka · +91 80500 24651</p>
        </motion.div>
        <div className="relative h-[420px] sm:h-[560px]"><Scene/><div className="glass absolute bottom-7 left-2 rounded-2xl px-5 py-4 shadow-glow"><div className="flex items-center gap-3"><Sparkles className="text-electric"/><div><p className="text-sm font-semibold">Curiosity → Code → Impact</p><p className="text-xs text-slate-400">Building practical AI solutions</p></div></div></div></div>
      </div>
      <a href="#about" className="absolute bottom-7 left-1/2 -translate-x-1/2 text-slate-500"><ArrowDown className="animate-bounce"/></a>
    </section>

    <section id="about" className="mx-auto max-w-7xl px-5 py-28">
      <motion.div initial="hidden" whileInView="show" viewport={{once:true}} variants={fade}>
        <p className="section-kicker">01 / About me</p><h2 className="mt-3 text-4xl font-bold sm:text-5xl">Turning ideas into <span className="gradient-text">intelligent solutions.</span></h2>
        <div className="mt-8 grid gap-8 md:grid-cols-[1.2fr_.8fr]">
          <p className="leading-8 text-slate-400">I am an Artificial Intelligence and Machine Learning graduate with academic and practical experience in machine learning, data science, Python programming and web application development. My experience includes data preprocessing, analytics, dashboards and applied AI projects. I have also participated in hackathons and presented research at a national conference.</p>
          <div className="glass rounded-3xl p-6"><GraduationCap className="text-electric" size={30}/><p className="section-kicker mt-4">Education</p><h3 className="mt-3 text-xl font-bold">B.E. in Artificial Intelligence and Machine Learning</h3><p className="mt-2 text-sm text-slate-400">C. Byregowda Institute of Technology, Kolar · VTU affiliated</p><p className="mt-3 text-sm text-slate-300">2022–2026 <span className="text-electric">·</span> CGPA 7.0/10</p><p className="mt-1 text-xs text-slate-500">PUC: 68.6% · SSLC: 69.28%</p></div>
        </div>
      </motion.div>
    </section>

    <section aria-label="Highlights" className="mx-auto max-w-7xl px-5 pb-20">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{stats.map(x=><motion.div key={x.label} variants={fade} initial="hidden" whileInView="show" viewport={{once:true}} className="glass rounded-2xl p-6 text-center"><p className="gradient-text text-3xl font-black sm:text-4xl">{x.value}</p><p className="mt-2 text-xs leading-5 text-slate-400">{x.label}</p></motion.div>)}</div>
    </section>

    <section id="skills" className="bg-white/[.02] px-5 py-24">
      <div className="mx-auto max-w-7xl"><p className="section-kicker">02 / Toolkit</p><h2 className="mt-3 text-4xl font-bold">Technical skills</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">{skillGroups.map(group=>{const Icon=group.icon;return <motion.div variants={fade} initial="hidden" whileInView="show" viewport={{once:true}} key={group.title} className="glass card-hover rounded-3xl p-7"><Icon className="text-electric" size={30}/><h3 className="mt-5 text-xl font-bold">{group.title}</h3><div className="mt-5 flex flex-wrap gap-2">{group.items.map(item=><span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300">{item}</span>)}</div></motion.div>})}</div>
      </div>
    </section>

    <section id="projects" className="mx-auto max-w-7xl px-5 py-28">
      <p className="section-kicker">03 / Selected work</p><h2 className="mt-3 text-4xl font-bold sm:text-5xl">Projects built with <span className="gradient-text">purpose.</span></h2>
      <div className="mt-12 grid gap-5 lg:grid-cols-3">{projects.map(project=><motion.article initial="hidden" whileInView="show" viewport={{once:true}} variants={fade} key={project.number} className="glass card-hover flex flex-col rounded-3xl p-7"><div className="flex items-center justify-between"><span className="text-sm text-electric">{project.number} / 03</span><span className="rounded-full bg-electric/10 px-3 py-1 text-[10px] text-electric">{project.tag}</span></div><h3 className="mt-8 text-2xl font-bold leading-tight">{project.title}</h3>{project.badge && <p className="mt-3 inline-block self-start rounded-full bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">{project.badge}</p>}<p className="mt-4 flex-1 text-sm leading-7 text-slate-400">{project.desc}</p><div className="mt-6 flex flex-wrap gap-2">{project.tech.map(t=><span key={t} className="text-xs text-slate-500">#{t.replaceAll(" ","")}</span>)}</div><a href={project.github} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-electric">View on GitHub <ArrowUpRight size={16}/></a></motion.article>)}</div>
    </section>

    <section id="experience" className="bg-white/[.02] px-5 py-24">
      <div className="mx-auto max-w-7xl"><p className="section-kicker">04 / Experience</p><h2 className="mt-3 text-4xl font-bold">Learning by doing.</h2>
        <div className="glass mt-10 max-w-4xl rounded-3xl p-8"><div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="text-2xl font-bold">Data Analyst Intern</h3><p className="mt-1 text-electric">Rooman Technologies · Bengaluru, Karnataka</p></div><span className="rounded-full border border-white/10 px-4 py-2 text-xs text-slate-400">Jan 2026 – Present</span></div><ul className="mt-6 list-disc space-y-3 pl-5 leading-7 text-slate-400"><li>Cleaned and preprocessed datasets of 50,000+ rows using Python (Pandas, NumPy), resolving missing values, duplicates and inconsistencies and improving data accuracy by 55%.</li><li>Standardised and transformed raw data from multiple sources into structured formats, improving pipeline efficiency and cutting data preparation time.</li><li>Designed interactive Power BI / Tableau dashboards to visualise KPIs and business metrics for stakeholder reporting.</li><li>Automated weekly and monthly reporting using Python and Excel, saving ~6 hours of manual work per week across the team.</li></ul><div className="mt-6 flex flex-wrap gap-2">{["Python","Pandas","NumPy","Power BI","Tableau","Excel"].map(t=><span key={t} className="rounded-full bg-white/5 px-3 py-2 text-xs text-slate-300">{t}</span>)}</div></div>
      </div>
    </section>

    <section id="achievements" className="mx-auto max-w-7xl px-5 py-24">
      <p className="section-kicker">05 / Recognition</p><h2 className="mt-3 text-4xl font-bold">Achievements & certifications</h2>
      <div className="mt-9 grid gap-5 md:grid-cols-2">
        <div className="glass rounded-3xl p-7"><Trophy className="text-electric" size={30}/><h3 className="mt-5 text-xl font-bold">Awards & research</h3><ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-slate-400"><li>HackHive 2025 — First Place Winner, CBIT.</li><li>Best Final Year Project Award (1st Place) — NeuroLearn, CBIT.</li><li>Presented research at the 7th National Conference on Recent Trends in Engineering Science and Technology, CBIT.</li></ul></div>
        <div className="glass rounded-3xl p-7"><FileText className="text-electric" size={30}/><h3 className="mt-5 text-xl font-bold">Certifications</h3><ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-slate-400"><li>Google — Python for DS & ML (Coursera).</li><li>Google AI Essentials (Coursera).</li><li>Foundation of Data Science (Coursera).</li></ul></div>
      </div>
    </section>

    <section id="contact" className="px-5 py-24">
      <div className="mx-auto max-w-5xl text-center"><p className="section-kicker">06 / Contact</p><h2 className="mt-4 text-4xl font-black sm:text-6xl">Let's build something <span className="gradient-text">meaningful.</span></h2><p className="mx-auto mt-6 max-w-xl leading-8 text-slate-400">Open to opportunities in AI/ML, Data Analytics, Software Development and Data Science.</p><a href="mailto:dhananjaydhananjay858@gmail.com?subject=Portfolio%20contact" className="mt-9 inline-flex items-center gap-3 rounded-full bg-electric px-7 py-4 font-bold text-ink hover:scale-105">dhananjaydhananjay858@gmail.com <ArrowUpRight/></a><div className="mt-8 flex justify-center gap-6 text-sm text-slate-400"><a className="hover:text-electric" href="https://github.com/dhananjayg-ai" target="_blank" rel="noreferrer">GitHub</a><a className="hover:text-electric" href="https://linkedin.com/in/dhananjaya-g-b25b3a279/" target="_blank" rel="noreferrer">LinkedIn</a></div><p className="mt-4 text-xs text-slate-500">+91 80500 24651 · Bengaluru, Karnataka</p></div>
    </section>
    <footer className="border-t border-white/5 px-5 py-7 text-center text-xs text-slate-500">© {new Date().getFullYear()} Dhananjaya G. · Built with Next.js &amp; Three.js</footer>
  </main>;
}
