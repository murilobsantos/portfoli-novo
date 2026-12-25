"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const [aberto, setAberto] = useState(false);
  const pathname = usePathname();
  const ativo = (href: string) => pathname === href || pathname?.startsWith(href + "/") ? "is-active" : undefined;
  return <header className="site-header">
    <Link href="/" className="site-brand" aria-label="Murilo Santos, início"><span>MS</span><small>Murilo Santos<br/>Creative developer</small></Link>
    <button className="site-menu-button" onClick={() => setAberto(!aberto)} aria-expanded={aberto} aria-label="Alternar menu"><i/><i/></button>
    <nav className={aberto ? "is-open" : ""}>
      <Link href="/projetos" className={ativo("/projetos")} aria-current={ativo("/projetos") ? "page" : undefined} onClick={() => setAberto(false)}>Projetos</Link>
      <Link href="/devlog" className={ativo("/devlog")} aria-current={ativo("/devlog") ? "page" : undefined} onClick={() => setAberto(false)}>Devlog</Link>
      <Link href="/sobre" className={ativo("/sobre")} aria-current={ativo("/sobre") ? "page" : undefined} onClick={() => setAberto(false)}>Sobre</Link>
      <Link href="/contato" className="site-contact" onClick={() => setAberto(false)}>Vamos conversar ↗</Link>
    </nav>
  </header>;
}
