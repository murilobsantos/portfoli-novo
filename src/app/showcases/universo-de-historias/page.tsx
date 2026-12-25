import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import styles from "./styles.module.css";

export const metadata: Metadata = { title:"Universo de Histórias — Estudo de caso", description:"Eu relancei minha plataforma de leitura e publicação: login corrigido, catálogo semeado com histórias de IA rotuladas, analytics próprio anônimo e os primeiros leitores reais." };

const decisoes=[
  ["01","Medir sem espionar — e descobrir o GA quebrado","Eu não quis depender só do Google Analytics, então construí um analytics próprio e anônimo: conto visitas e leituras sem guardar IP nem fingerprint de ninguém. Foi medindo por conta própria que eu encontrei o problema escondido — o GA estava quebrado, porque eu passava dataLayer.push(args) em vez de arguments, e ele nunca registrou direito. Eu corrigi a chamada e passei a confiar nos números que eu mesmo coleto."],
  ["02","Ler uma história não é editá-la","Eu percebi que cada visualização chamava story.save() e mexia no updatedAt da história — ou seja, só de alguém ler, a obra parecia recém-atualizada e bagunçava qualquer ordenação por recência. Eu troquei isso por um updateOne com $inc e timestamps:false: a view soma, a data de edição fica intacta."],
  ["03","A capa inteira, sem corte","As capas estavam sendo cortadas nos cards porque eu forçava uma proporção 4/3 num material que nasce 2/3. Em vez de aceitar o corte como estética, eu ajustei o card para a proporção exata das capas. Resultado simples: a arte que eu gerei aparece inteira, do título ao selo."],
  ["04","Menos peso antes da primeira leitura","Eu medi o custo de entrada e achei gordura: o JavaScript inicial caiu de 142 para 113 KB gzip quando eu passei a carregar partes da interface com React.lazy, e as imagens que pesavam 2,4 MB em PNG viraram WebP de cerca de 150 KB. Quem chega por um link compartilhado não deveria pagar esse pedágio antes de ler a primeira linha."],
  ["05","Prévia ao compartilhar, sem SSR","Compartilhar uma história mostrava uma prévia genérica, porque a plataforma não faz SSR. Eu resolvi sem reescrever a arquitetura: um rewrite que só vale para bots sociais e entrega uma função OG com capa, título e sinopse daquela história. Eu deixei o Googlebot fora da regra de propósito, para não prejudicar a indexação normal das páginas."],
  ["06","Majors com calma, em branch","Eu atualizei as fundações sem pressa e sem apostar a produção: Mongoose 9, React Router 7 e Express 5 entraram primeiro em branch, eu testei cada um e só então publiquei. No caminho eu também tratei o chunk stale depois de deploy — quando o navegador pede um pedaço antigo do bundle, a página se recarrega uma única vez, sozinha, em vez de quebrar na cara do leitor."],
  ["07","O gargalo virou distribuição","Com o produto de pé, eu fui divulgar — e aprendi na prática: meus posts nas comunidades foram barrados pelo filtro de karma das contas novas, mesmo com autorização de moderadores em um dos casos. Ainda assim, no primeiro dia medido foram 24 visitas, e 2 leitores interessados chegaram pelo Reddit e responderam. Eu entendi que o problema deixou de ser produto e passou a ser presença: participar de verdade antes de divulgar."],
];

export default function UniversoHistoriasPage(){return <div className="portfolio-shell universe-case"><SiteHeader/><main>
  <header className="universe-hero"><div className="universe-lines"/><div className="case-topline"><Link href="/projetos">← Retornar ao mapa</Link><span>Projeto principal · Produto em produção</span></div><span className="universe-glyph">書</span><div><span className="eyebrow">O arquivo vivo</span><h1>Universo<br/>de <em>Histórias.</em></h1><p>Eu construí uma plataforma para histórias encontrarem leitores. Ela quase morreu em silêncio — e eu decidi relançá-la em vez de fingir que estava tudo bem.</p></div><a href="#problema">Abrir o arquivo ↓</a></header>

  <section id="problema" className="universe-statement"><span className="eyebrow">O problema</span><h2>A plataforma existia. Ninguém conseguia entrar — e não havia <em>o que ler.</em></h2><div>
    <p>Eu lancei o Universo de Histórias uma primeira vez e o login quebrado matou o lançamento: quem chegava interessado batia na porta e ia embora. Quando eu voltei a olhar para o projeto, em dezembro de 2026, encontrei exatamente o que eu temia — autenticação falhando e um catálogo vazio. Uma plataforma de leitura sem nada para ler não convence ninguém, nem leitor, nem autor.</p>
    <p>Eu decidi relançar sem maquiagem. Corrigi o caminho de entrada, semeei o catálogo com 4 histórias geradas por IA e rotuladas como tal — 8 capítulos cada, no espírito das webnovels de cultivo que eu leio — e assumi uma cadência semanal de publicação. Conteúdo primeiro, monetização depois: eu prefiro provar que alguém volta para ler antes de cobrar qualquer coisa.</p>
  </div></section>

  <section className="universe-window"><div className="universe-live"><Image src="/evidencias/universo-biblioteca-persistencia.png" alt="Biblioteca pública do Universo de Histórias exibindo histórias persistidas" fill sizes="(max-width: 800px) 100vw, 86vw" /></div><div><span className={styles.figureCaption}>FIG. 01 · O CATÁLOGO QUE EU SEMEEI</span><p className={styles.figureNote}>A biblioteca pública em produção, depois do relançamento de dezembro de 2026: 4 histórias de IA rotuladas, 8 capítulos cada, em sessão pública sem login. Eu preferi um catálogo pequeno e honesto a uma prateleira vazia esperando autores que ainda não vieram.</p></div><div className="universe-proof-grid"><figure><div><Image src="/evidencias/universo-historia-publicada.png" alt="Página pública da história O Discípulo que a Montanha Expulsou, com capa, sinopse e capítulos" fill sizes="(max-width: 800px) 100vw, 58vw" /></div><figcaption>FIG. 02 · História publicada com capa, sinopse e capítulos acessíveis.</figcaption></figure><figure><div><Image src="/evidencias/universo-welcome-mobile.png" alt="Universo de Histórias executado em viewport móvel" fill sizes="300px" /></div><figcaption>FIG. 03 · A entrada pública em viewport móvel.</figcaption></figure></div><a className="live-product-link" href="https://universohistorias.vercel.app/story/6b2bf842c4819af184b90d81" target="_blank" rel="noreferrer">Ler uma história publicada ↗</a></section>

  <section className="universe-foundations"><header><span className="eyebrow">Decisões</span><h2>Problema, decisão, resultado — sem maquiagem.</h2></header><div>{decisoes.map(d=><article key={d[0]}><span>{d[0]}</span><h3>{d[1]}</h3><p>{d[2]}</p></article>)}</div></section>

  <section className="universe-state"><div><span className="eyebrow">Estado em 25 de dezembro de 2026</span><h2>Funciona, mede, publica.<br/><em>Falta gente.</em></h2></div><div>
    <p>Eu não vou inventar tração: não há receita, não há uma base de usuários para exibir. O que existe é uma plataforma em produção que eu mesmo meço — 24 visitas no primeiro dia medido, 2 leitores interessados vindos do Reddit, um catálogo que cresce toda semana e uma lista honesta do que ainda falta. É pouco, e é real. Eu prefiro construir em cima disso a enfeitar número que eu não tenho.</p>
    <ul>
      <li><span>01</span>Autores reais publicando além do catálogo que eu semeei</li>
      <li><span>02</span>Moderação pronta antes de qualquer escala</li>
      <li><span>03</span>Retenção: provar que o leitor volta na cadência semanal</li>
    </ul>
  </div></section>

  <nav className="case-next"><Link href="/landing-pages"><span>Ver também</span><b>Cinco Mundos</b></Link><Link href="/projetos"><span>Fechar o arquivo</span><b>Retornar ao mapa ↗</b></Link></nav>
  </main><SiteFooter/></div>}
