"use client";

import { useState } from "react";
import styles from "./styles.module.css";

// Contato real sem backend: o formulário monta a mensagem e abre o
// e-mail ou o WhatsApp do visitante já preenchidos. Nada finge envio.
// Para envio direto no futuro, criar rota com Resend usando
// process.env.RESEND_API_KEY (configurar na Vercel, nunca no código).
const EMAIL = "murilobsantos12@gmail.com";
const WHATSAPP = "5527997239955";

export default function ContactForm() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [assunto, setAssunto] = useState("");
  const [mensagem, setMensagem] = useState("");

  const corpo = `${mensagem}\n\n— ${nome}${email ? ` (${email})` : ""}`;
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(assunto || "Contato pelo portfólio")}&body=${encodeURIComponent(corpo)}`;
  const whats = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Olá, Murilo! Sou ${nome || "..."}. ${assunto ? assunto + " — " : ""}${mensagem}`)}`;

  return (
    <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
      <div className={styles.formHeading}><span>FORMULÁRIO 01</span><p>Preencha e escolha o canal — a mensagem abre pronta no seu e-mail ou WhatsApp.</p></div>
      <div className={styles.row}>
        <label><span>01 · Seu nome *</span><input id="name" name="name" required autoComplete="name" placeholder="Como devo chamar você?" value={nome} onChange={(e) => setNome(e.target.value)} /></label>
        <label><span>02 · Seu e-mail</span><input id="email" name="email" type="email" autoComplete="email" placeholder="voce@exemplo.com" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      </div>
      <label><span>03 · Assunto *</span><input id="subject" name="subject" required placeholder="Produto, colaboração, oportunidade..." value={assunto} onChange={(e) => setAssunto(e.target.value)} /></label>
      <label><span>04 · A ideia *</span><textarea id="message" name="message" required placeholder="Contexto, objetivo e o que você espera desta conversa." value={mensagem} onChange={(e) => setMensagem(e.target.value)} /></label>
      <div className={styles.submit}>
        <p>Sem intermediários: a mensagem sai do seu próprio e-mail ou WhatsApp.</p>
        <a href={mailto}>Enviar por e-mail <b>↗</b></a>
        <a href={whats} target="_blank" rel="noreferrer">Enviar no WhatsApp <b>↗</b></a>
      </div>
    </form>
  );
}
