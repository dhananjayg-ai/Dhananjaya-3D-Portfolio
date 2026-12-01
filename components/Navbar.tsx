"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
const links = [["About","about"],["Skills","skills"],["Projects","projects"],["Experience","experience"],["Awards","achievements"],["Contact","contact"]];
export default function Navbar() {
  const [open,setOpen] = useState(false);
  return <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-[#070914]/75 backdrop-blur-xl">
    <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
      <a href="#home" className="font-black tracking-tight text-xl">DG<span className="text-electric">.</span></a>
      <div className="hidden items-center gap-8 md:flex">{links.map(([label,id])=><a key={id} href={`#${id}`} className="text-sm text-slate-300 transition hover:text-electric">{label}</a>)}</div>
      <a href="#contact" className="hidden rounded-full border border-electric/40 px-5 py-2 text-sm text-electric hover:bg-electric/10 md:block">Let's connect ↗</a>
      <button className="md:hidden" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
    </nav>
    {open && <div className="glass flex flex-col gap-4 px-6 py-5 md:hidden">{links.map(([label,id])=><a onClick={()=>setOpen(false)} key={id} href={`#${id}`}>{label}</a>)}</div>}
  </header>;
}
