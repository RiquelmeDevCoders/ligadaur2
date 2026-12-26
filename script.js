// Contador: soma visitas e cliques no Supabase da Krow. A chave é pública e só consegue somar e ler o total de visitas.
const CONTA = { site: 'liga-da-ur2', url: 'https://tsysustoykoudcijjdgd.supabase.co/rest/v1/rpc/', chave: 'sb_publishable_VPpQX6xpudNz8G8DfQ_a_w_WVq4W4vJ' };
const $ = id => document.getElementById(id);
const parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
const escudo = t => `assets/times/${t}.webp`;
const PICO = 'cubic-bezier(.825,0,.15,1)';

// ---------- contador ----------
const teste = /^(localhost|127\.)|claude|deploy-preview|-projects\.vercel\.app$/.test(location.hostname) || navigator.webdriver || /headless|bot|crawl|spider|vercel|lighthouse/i.test(navigator.userAgent);
const chamar = (fn, corpo) => fetch(CONTA.url + fn, { method: 'POST', keepalive: true, headers: { apikey: CONTA.chave, 'Content-Type': 'application/json' }, body: JSON.stringify(corpo) });
const contar = (acao, detalhe) => teste ? Promise.resolve() : chamar('registrar_site', { p_site: CONTA.site, p_acao: acao, p_detalhe: detalhe || null }).catch(() => {});
function girar(n) {
  const casas = String(n).padStart(5, '0');
  $('giros').innerHTML = [...casas].map(() => `<i aria-hidden="true"><span>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `<em>${d}</em>`).join('')}</span></i>`).join('');
  $('giros').setAttribute('role', 'img');
  $('giros').setAttribute('aria-label', String(n));
  $('catraca').hidden = false;
  setTimeout(() => document.querySelectorAll('#giros span').forEach((s, i) => { s.style.transitionDelay = i * 90 + 'ms'; s.style.transform = `translateY(${-52 * casas[i]}px)`; }), 60);
}
(async () => {
  let nova = true;
  try { nova = !sessionStorage.getItem('liga-visita'); sessionStorage.setItem('liga-visita', '1'); } catch {}
  if (nova) await contar('visita');
  try { const r = await chamar('total_visitas_site', { p_site: CONTA.site }); const n = await r.json(); if (r.ok && n > 0) girar(n); } catch {}
})();
document.addEventListener('click', e => { const a = e.target.closest('[data-c]'); if (a) contar(...a.dataset.c.split(':')); });

// ---------- placar ----------
const LEMBRAR = JOGOS.filter(j => j[1].includes('Final') || j[3] + j[4] >= 9);
let vez = LEMBRAR.findIndex(j => j[1].includes('Copa')), relogio, pausado = parado;
function placar(anima) {
  const [ano, fase, a, ga, gb, b] = LEMBRAR[vez];
  const troca = () => {
    $('p-fase').textContent = fase; $('p-ano').textContent = ano;
    $('p-e1').src = escudo(a); $('p-e2').src = escudo(b); $('p-n1').textContent = TIMES[a]; $('p-n2').textContent = TIMES[b];
    $('p-g1').textContent = ga; $('p-g2').textContent = gb;
  };
  if (!anima || parado) return troca();
  const partes = ['p-e1', 'p-e2', 'p-g1', 'p-g2'].map($);
  Promise.all(partes.map(p => p.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(0)' }], { duration: 220, easing: PICO, fill: 'forwards' }).finished))
    .then(() => { troca(); partes.forEach(p => { p.getAnimations().forEach(x => x.cancel()); p.animate([{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 320, easing: PICO }); }); });
}
const andar = n => { vez = (vez + n + LEMBRAR.length) % LEMBRAR.length; placar(true); };
const ligar = () => { clearInterval(relogio); if (!pausado) relogio = setInterval(() => document.hidden || andar(1), 5000); };
const botaoPausa = () => { $('p-pausa').textContent = pausado ? 'Continuar' : 'Pausar'; $('p-pausa').setAttribute('aria-pressed', pausado); };
$('p-prox').onclick = () => { andar(1); ligar(); };
$('p-ant').onclick = () => { andar(-1); ligar(); };
$('p-pausa').onclick = () => { pausado = !pausado; botaoPausa(); ligar(); };
placar(); botaoPausa(); ligar();

// ---------- contagem regressiva (liga quando EDICAO.inicio tem data) ----------
if (EDICAO.inicio) {
  const alvo = new Date(EDICAO.inicio + ':00-03:00');
  const tique = () => {
    const s = Math.floor((alvo - Date.now()) / 1000);
    if (s <= 0) { $('contagem').hidden = true; return; }
    $('contagem').hidden = false;
    $('tempo').innerHTML = [[Math.floor(s / 86400), 'dias'], [Math.floor(s / 3600) % 24, 'horas'], [Math.floor(s / 60) % 60, 'min'], [s % 60, 'seg']].map(([n, t]) => `<span>${n}<small>${t}</small></span>`).join('');
  };
  $('data-nota').textContent = `a próxima começa em ${alvo.toLocaleDateString('pt-BR', { timeZone: 'America/Recife', day: 'numeric', month: 'long', year: 'numeric' })}. Confirme os valores no WhatsApp.`;
  tique(); setInterval(tique, 1000);
}

// ---------- mata-mata ----------
const G = ['A', 'B', 'C', 'D'];
let grupos, passam, quartas, semis, campeao, contouPalpite = false;
function sortear() {
  const s = Object.keys(TIMES);
  for (let i = s.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [s[i], s[j]] = [s[j], s[i]]; }
  grupos = G.map((_, i) => s.slice(i * 4, i * 4 + 4)); passam = G.map(() => []);
  quartas = [null, null, null, null]; semis = [null, null]; campeao = null;
  chave();
}
const linha = (t, dados, marcado, extra = '') => t
  ? `<button class="sel" ${dados} aria-pressed="${!!marcado}"><img src="${escudo(t)}" alt="" width="40" height="40">${TIMES[t]}<span>${extra}</span></button>`
  : '<button class="sel" disabled>A definir</button>';
function chave() {
  const [a, b, c, d] = passam;
  const jq = [[a[0], b[1]], [c[0], d[1]], [b[0], a[1]], [d[0], c[1]]], js = [[quartas[0], quartas[1]], [quartas[2], quartas[3]]];
  const faltam = 8 - passam.flat().length;
  const jogos = (l, v, f) => l.map((j, i) => `<div class="jogo">${j.map(t => linha(t, `data-f="${f}" data-i="${i}" data-t="${t}"`, t && v[i] === t)).join('')}</div>`).join('');
  $('passo').textContent = campeao ? `Deu ${TIMES[campeao]} no teu mata-mata.`
    : faltam ? `Escolhe quem passa: 1º e 2º de cada grupo. Falta${faltam > 1 ? 'm' : ''} ${faltam}.`
    : quartas.includes(null) ? 'Agora as quartas. Toca em quem ganha.' : semis.includes(null) ? 'Semifinal. Quem vai pra final?' : 'É a final. Quem leva a taça?';
  $('chave').innerHTML = `<div class="grupos">${grupos.map((g, i) => `<div class="grupo"><h3>Grupo ${G[i]}</h3>${g.map(t => { const p = passam[i].indexOf(t); return linha(t, `data-f="g" data-i="${i}" data-t="${t}"`, p >= 0, p >= 0 ? p + 1 + 'º' : ''); }).join('')}</div>`).join('')}</div>` +
    (faltam ? '' : `<div class="arvore" id="arvore"><div class="fase"><h3>Quartas</h3><div class="jogos">${jogos(jq, quartas, 'q')}</div></div><div class="fase"><h3>Semifinal</h3><div class="jogos">${jogos(js, semis, 's')}</div></div><div class="fase"><h3>Final</h3><div class="jogos">${jogos([semis], [campeao], 'f')}</div></div>` +
      (campeao ? `<div class="campeao"><img src="${escudo(campeao)}" alt="" width="150" height="150"><span>Campeão do teu palpite</span><b>${TIMES[campeao]}</b><a class="botao" target="_blank" rel="noopener" data-c="servico:palpite" href="https://wa.me/?text=${encodeURIComponent(`Meu campeão da Liga da UR-2 é o ${TIMES[campeao]}! Final contra o ${TIMES[semis.find(t => t !== campeao)]}. Monta o teu: ${location.origin}/#palpite`)}">Mandar no WhatsApp</a></div>` : '') + '</div>');
}
$('chave').addEventListener('click', e => {
  const x = e.target.closest('.sel'); if (!x || x.disabled) return;
  const { f, t } = x.dataset, i = +x.dataset.i, antes = passam.flat().length;
  if (f === 'g') {
    const p = passam[i], k = p.indexOf(t);
    if (k >= 0) p.splice(k, 1); else if (p.length < 2) p.push(t); else p[1] = t;
    quartas.fill(null); semis.fill(null); campeao = null;
  } else if (f === 'q') { if (quartas[i] !== t) { quartas[i] = t; semis[i >> 1] = null; campeao = null; } }
  else if (f === 's') { if (semis[i] !== t) { semis[i] = t; campeao = null; } }
  else campeao = t;
  chave();
  const volta = document.querySelector(`.sel[data-f="${f}"][data-i="${i}"][data-t="${t}"]`); if (volta) volta.focus({ preventScroll: true });
  if (f === 'g' && antes === 7 && passam.flat().length === 8) $('arvore').scrollIntoView({ behavior: parado ? 'auto' : 'smooth', block: 'center' });
  if (campeao && !contouPalpite) { contouPalpite = true; contar('pacote', 'palpite-completo'); }
});
$('sortear').onclick = sortear;
sortear();

// ---------- times ----------
$('mural').innerHTML = Object.keys(TIMES).map(t => `<button data-t="${t}" aria-pressed="false" aria-label="${TIMES[t]}" title="${TIMES[t]}"><img src="${escudo(t)}" alt="" width="204" height="204" loading="lazy"></button>`).join('');
const TITULOS = { bomba: 'Campeão de 2024', truaca: 'Campeão da Copa da Liga de 2022', macaquinho: 'Campeão de 2022', urdoido: 'Campeão de 2021', esquina: 'Vice de 2024' };
function ficha(t) {
  document.querySelectorAll('#mural button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === t));
  const js = JOGOS.filter(j => j[2] === t || j[5] === t), n = x => `<span class="${x === t ? 'eu' : ''}">${TIMES[x]}</span>`;
  $('ficha').innerHTML = `<header><img src="${escudo(t)}" alt="" width="130" height="130"><div><h3>${TIMES[t]}</h3>${TITULOS[t] ? `<p>${TITULOS[t]}</p>` : ''}</div></header>` +
    (js.length ? `<ul>${js.map(j => `<li><em>${j[0]}</em>${n(j[2])}<b>${j[3]} x ${j[4]}</b>${n(j[5])}</li>`).join('')}</ul>` : `<p>Jogou a edição de 2024. Os placares ainda não foram publicados no @ligadaur2.</p>`);
}
$('mural').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { ficha(b.dataset.t); const r = $('ficha').getBoundingClientRect(); if (r.top > innerHeight - 160) $('ficha').scrollIntoView({ behavior: parado ? 'auto' : 'smooth', block: 'nearest' }); } });
ficha('truaca');

// ---------- figurinha da Krow ----------
const fig = $('figurinha'), vira = fig.querySelector('.vira');
const virar = () => { const v = fig.classList.toggle('virada'); fig.classList.remove('mexe'); $('virar').setAttribute('aria-pressed', v); $('virar').textContent = v ? 'Ver a frente' : 'Virar a figurinha'; fig.querySelector('.verso').inert = !v; };
$('virar').onclick = virar; vira.onclick = virar;
if (!parado && matchMedia('(hover:hover)').matches) {
  vira.addEventListener('pointermove', e => { if (fig.classList.contains('virada')) return; const r = fig.getBoundingClientRect(); fig.classList.add('mexe'); vira.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 26 + 'deg'); vira.style.setProperty('--rx', -((e.clientY - r.top) / r.height - .5) * 18 + 'deg'); });
  vira.addEventListener('pointerleave', () => { fig.classList.remove('mexe'); vira.style.removeProperty('--ry'); vira.style.removeProperty('--rx'); });
}

// ---------- inscrição ----------
const fone = $('fone');
fone.addEventListener('input', () => {
  const d = fone.value.replace(/\D/g, '').slice(0, 11), m = d.length > 10 ? 7 : 6;
  fone.value = d.length > 6 ? `(${d.slice(0, 2)}) ${d.slice(2, m)}-${d.slice(m)}` : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d;
});
$('form').addEventListener('submit', e => {
  e.preventDefault();
  const v = id => $(id).value.trim(), d = v('fone').replace(/\D/g, '');
  const erros = { time: v('time') ? '' : 'Escreve o nome do time.', nome: v('nome') ? '' : 'Escreve o teu nome.', fone: d.length >= 10 ? '' : 'Coloca o telefone com DDD, tipo (81) 90000-0000.' };
  for (const k in erros) { $('e-' + k).textContent = erros[k]; $(k).setAttribute('aria-invalid', !!erros[k]); $(k).setAttribute('aria-describedby', 'e-' + k); }
  const ruim = Object.keys(erros).find(k => erros[k]); if (ruim) return $(ruim).focus();
  const msg = ['Oi! Quero inscrever meu time na Liga da UR-2.', `Time: ${v('time')}`, `Responsável: ${v('nome')}`, `Telefone: ${v('fone')}`, v('bairro') && `Bairro: ${v('bairro')}`].filter(Boolean).join('\n');
  contar('agendar', 'inscricao');
  window.open(`https://wa.me/${EDICAO.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
});
