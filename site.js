const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const bouge = !matchMedia('(prefers-reduced-motion: reduce)').matches, tel = innerWidth < 820 ? '-tel' : '';

// ---------- les 7 étapes du soin ----------
const ETAPES = [
  ['L’analyse', 'Andora observe votre cuir chevelu de près avant de commencer.', 'Sec, sensible ou fatigué, chaque cuir chevelu demande des gestes et des produits différents.', 'Vous vous installez, vous parlez de vos cheveux, vous vous laissez guider.'],
  ['Le massage', 'Crâne, nuque et épaules, avec des huiles végétales tièdes au creux des mains.', 'C’est là que se logent les tensions de la journée. Le massage les relâche une à une.', 'Une chaleur qui descend du front jusqu’aux épaules.'],
  ['Le gommage', 'De fins grains roulent sous les doigts, racine après racine.', 'Ils décollent les résidus de coiffants et les peaux mortes que le shampoing laisse derrière lui.', 'Un léger crépitement, puis une sensation de propre.'],
  ['Le shampoing', 'Une mousse choisie pour vos cheveux, travaillée lentement du bout des doigts.', 'Le produit a le temps d’agir et le massage continue pendant toute la mousse.', 'De la douceur, partout, et l’envie que ça ne s’arrête pas.'],
  ['La cascade', 'L’arche fait couler un rideau d’eau sur toute la chevelure.', 'L’eau rince en profondeur, en continu, sans jet fort ni mouvement brusque.', 'On n’entend plus que l’eau, et le reste s’éloigne.'],
  ['La vapeur', 'Le masque capillaire pose dans un nuage de vapeur chaude.', 'La chaleur aide le masque à bien envelopper chaque cheveu.', 'Un cocon tiède, et plus rien à faire.'],
  ['Le brossage', 'Brossage doux et séchage léger, avant de rouvrir les yeux.', 'Les cheveux sont démêlés sans tirer, et vous ressortez coiffée.', 'Des cheveux souples et la tête légère.'],
];
const IMAGES = ['analyse', 'massage', 'gommage', 'mousse', 'cascade', 'vapeur', 'brossage'];
$('#scenes').innerHTML = ETAPES.map(([t, p, q, r], k) => `<article class="etape${k % 2 ? ' inverse' : ''}"><div class="vue"><video class="film" data-film="${IMAGES[k]}" muted loop playsinline aria-hidden="true"></video></div>
<div class="etape-txt"><span class="numero">${k + 1}<small> sur 7</small></span><h3>${t}</h3><p class="chapo">${p}</p><dl><div><dt>À quoi ça sert</dt><dd>${q}</dd></div><div><dt>Ce que vous ressentez</dt><dd>${r}</dd></div></dl></div></article>`).join('');
$('#pas').innerHTML = ETAPES.map(([t], k) => `<button type="button" data-k="${k}">${t}</button>`).join('');
$('#pas').onclick = e => { const k = e.target.dataset.k, z = $('#scenes'); if (k) scrollTo({ top: z.getBoundingClientRect().top + scrollY + k * z.offsetHeight / 7 }); };

// ---------- les rituels (carte réelle d'Andora) ----------
const PHOTOS = { analyse: 'film/analyse.jpg', huile: 'film/massage.jpg', sel: 'film/gommage.jpg', mousse: 'film/mousse.jpg', eau: 'film/cascade.jpg', vapeur: 'film/vapeur.jpg', brosse: 'film/brossage.jpg', jelly: 'img/jelly.jpg', the: 'img/cabine.jpg' };
$('#arche').innerHTML = Object.entries(PHOTOS).map(([m, f]) => `<img src="${f}" data-m="${m}" alt="" loading="lazy">`).join('');
const RITUELS = [
  { nom: 'Rituel découverte', texte: 'Votre premier rendez-vous avec le head spa. Une heure pour goûter à tout, du massage à la cascade, sans se poser de questions. Le bon choix pour essayer ou pour offrir.', envie: 'Essayer, tout simplement', prix: 60, duree: '1 h', etapes: [['analyse', 'Analyse du cuir chevelu'], ['huile', 'Massage crâne, nuque et épaules aux huiles végétales'], ['sel', 'Gommage'], ['mousse', 'Shampoing relaxant'], ['eau', 'Cascade d’eau'], ['brosse', 'Séchage léger']] },
  { nom: 'Rituel Sakura', texte: 'Le soin pour lâcher prise. Une demi-heure de plus que la découverte, avec un masque capillaire qui pose sous la vapeur chaude pendant que vous vous reposez.', envie: 'Décrocher complètement', prix: 80, duree: '1 h 30', etapes: [['analyse', 'Analyse du cuir chevelu'], ['huile', 'Massage crâne, nuque et épaules aux huiles végétales'], ['sel', 'Gommage purifiant'], ['mousse', 'Shampoing personnalisé'], ['eau', 'Cascade d’eau relaxante'], ['vapeur', 'Masque capillaire sous vapeur chaude'], ['brosse', 'Brossage et séchage léger']] },
  { nom: 'Rituel pousse et vitalité', texte: 'Pour des cheveux fatigués ou qui manquent de force. Les huiles de ricin et de romarin, la brosse stimulante et vingt minutes de massage avec accessoires réveillent le cuir chevelu.', envie: 'Chouchouter des cheveux fatigués', prix: 100, duree: '1 h 30', etapes: [['analyse', 'Analyse du cuir chevelu'], ['huile', 'Massage crânien aux huiles de ricin et romarin'], ['sel', 'Gommage à la brosse stimulante'], ['mousse', 'Shampoing spécifique, 20 min de massage avec accessoires'], ['eau', 'Cascade d’eau relaxante'], ['vapeur', 'Masque fortifiant sous vapeur'], ['brosse', 'Brossage et séchage léger, sérum'], ['the', 'Thé ou tisane']] },
  { nom: 'Rituel impérial', texte: 'Le plus complet. L’acupression détend le crâne, le sel marin purifie, et le Jelly Mask prend soin du visage pendant que le masque travaille sur les cheveux.', envie: 'Le grand soin, visage compris', prix: 125, duree: '1 h 30', etapes: [['analyse', 'Analyse du cuir chevelu'], ['huile', 'Acupression crânienne, massage nuque et épaules'], ['sel', 'Gommage purifiant au sel marin'], ['vapeur', 'Masque cheveux sous vapeur'], ['jelly', 'Jelly Mask relaxant et hydratant pour le visage'], ['brosse', 'Brossage et séchage léger, sérum'], ['the', 'Thé ou tisane détox']] },
];
const CURE = 'Cure spéciale pousse (3 séances)';

$('#envies').innerHTML = RITUELS.map((r, i) => `<button type="button" data-i="${i}">${r.envie}</button>`).join('');
$('#noms').innerHTML = RITUELS.map((r, i) => `<button type="button" role="tab" id="onglet-${i}" aria-controls="detail" data-i="${i}">${r.nom}<span>${r.prix} €</span></button>`).join('');
$$('.liste-rituels').forEach(s => {
  s.innerHTML = RITUELS.map(r => `<option value="${r.nom}">${r.nom}, ${r.prix} €</option>`).join('') + ('cure' in s.dataset ? `<option value="${CURE}">${CURE}, 270 €</option>` : '');
  s.selectedIndex = 1;
});

let geste = 0, attente;
function montrer(k) {
  geste = k; const l = $$('#detail li'); l.forEach((x, i) => x.classList.toggle('ici', i === k));
  $$('#arche img').forEach(x => x.classList.toggle('ici', x.dataset.m === l[k].dataset.m));
}
function ouvrir(i) {
  const r = RITUELS[i];
  $$('#envies button').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  $$('#noms button').forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
  $('#detail').setAttribute('aria-labelledby', 'onglet-' + i);
  $('#detail').innerHTML = `<header><strong>${r.prix} €</strong><span>${r.duree}</span></header><p class="explique">${r.texte}</p><ol>${r.etapes.map(([m, t]) => `<li data-m="${m}">${t}</li>`).join('')}</ol><a class="btn" href="#reserver" data-choix="${r.nom}">Réserver ce rituel</a>`;
  montrer(0);
}
ouvrir(1);
$('#rituels').addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) ouvrir(+b.dataset.i); });
$('#noms').addEventListener('keydown', e => {
  const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault();
  const i = (+e.target.dataset.i + d + 4) % 4; ouvrir(i); $('#onglet-' + i).focus();
});
$('#detail').addEventListener('pointerover', e => { const l = e.target.closest('li'); if (l) montrer($$('#detail li').indexOf(l)); });
// l'image avance toute seule, sauf quand la souris est sur la liste
if (bouge) new IntersectionObserver(([e]) => { clearInterval(attente); if (e.isIntersecting) attente = setInterval(() => { if (!$('#detail').matches(':hover')) montrer((geste + 1) % $$('#detail li').length); }, 2800); }).observe($('#arche'));
document.addEventListener('click', e => { const c = e.target.closest('[data-choix]'); if (c) $('#form-resa').rituel.value = c.dataset.choix; });

// ---------- lumières, respiration, son de l'eau ----------
const LUMIERES = [['Ambre et violet', '#ff9a4d', '#a24dff'], ['Rose et corail', '#ff8a7a', '#ff3d8a'], ['Or et vert', '#ffc56a', '#2fd08a'], ['Bleu lagon', '#8fc7ff', '#1f6bff'], ['Feu de bois', '#ff7a2a', '#ff4a12']];
$('#lumieres').innerHTML = LUMIERES.map(([n, a, b], i) => `<button type="button" style="--a:${a};--b:${b}" aria-label="${n}" title="${n}" aria-pressed="${!i}"></button>`).join('');
const AMBIANCES = ['Ambre et violet, comme les soirs dans la cabine.', 'Rose et corail, une lumière tendre et enveloppante.', 'Or et vert, un matin au jardin.', 'Bleu lagon, pour la fraîcheur et le calme.', 'Feu de bois, la chaleur d’un soir d’hiver.'];
function eclairer(i) {
  $$('#lumieres button').forEach((b, k) => b.setAttribute('aria-pressed', k === i)); $('#nom-lumiere').textContent = AMBIANCES[i];
  $('#teinte').style.background = `linear-gradient(120deg,${LUMIERES[i][1]},${LUMIERES[i][2]})`;
}
eclairer(0);
$('#lumieres').onclick = e => { const i = $$('#lumieres button').indexOf(e.target); if (i >= 0) eclairer(i); };

let audio, gain;
function son(on) {
  if (on && !audio) {
    audio = new (window.AudioContext || window.webkitAudioContext)();
    const n = audio.sampleRate * 4, buf = audio.createBuffer(2, n, audio.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c); let b = 0;
      for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; b = (b + .03 * w) / 1.03; d[i] = b * 2.4 + w * .05; }
      for (let i = 0; i < 4000; i++) { const f = i / 4000; d[i] = d[i] * f + d[n - 4000 + i] * (1 - f); } // raccord sans clic
    }
    const src = audio.createBufferSource(); src.buffer = buf; src.loop = true; src.loopEnd = (n - 4000) / audio.sampleRate;
    const f = audio.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1500;
    const lfo = audio.createOscillator(), lg = audio.createGain(); lfo.frequency.value = .11; lg.gain.value = 420; lfo.connect(lg).connect(f.frequency); lfo.start();
    gain = audio.createGain(); gain.gain.value = 0; src.connect(f).connect(gain).connect(audio.destination); src.start();
  }
  if (!audio) return;
  audio.resume(); gain.gain.setTargetAtTime(on ? .32 : 0, audio.currentTime, .6);
  $('#son').setAttribute('aria-pressed', on); $('#son').textContent = on ? 'Couper le son de l’eau' : 'Mettre le son de l’eau';
}
$('#son').onclick = () => son($('#son').getAttribute('aria-pressed') !== 'true');

let minuteur;
const souffle = (z, s) => { $('#pause .film').style.cssText = `scale:${z};transition-duration:${s}s`; };
function finPause(titre) { clearTimeout(minuteur); minuteur = 0; $('#consigne').textContent = titre; $('#respirer').textContent = 'Recommencer'; souffle(1, 2); }
$('#respirer').onclick = () => {
  if (minuteur) return finPause('À tout de suite');
  $('#respirer').textContent = 'Arrêter'; let t = 0;
  (function cycle() { // 6 cycles de 10 s : 4 s d'inspiration, 6 s d'expiration
    if (t >= 12) return finPause('Imaginez la même chose pendant une heure');
    const inspire = t % 2 === 0; $('#consigne').textContent = inspire ? 'Inspirez' : 'Soufflez doucement';
    souffle(inspire ? 1.12 : 1, inspire ? 4 : 6); t++; minuteur = setTimeout(cycle, inspire ? 4000 : 6000);
  })();
};

// ---------- les saisons ----------
const SAISONS = [
  ['Hiver', 'Décembre à février', ['Orange douce', 'Cannelle', 'Pin sylvestre'], 'Soin réconfortant', '#8e3b22'],
  ['Printemps', 'Mars à mai', ['Eucalyptus', 'Citron', 'Romarin à cinéole'], 'Soin détox et légèreté', '#56633f'],
  ['Été', 'Juin à août', ['Menthe poivrée', 'Tea tree', 'Lavande fine'], 'Soin fraîcheur', '#8f5a12'],
  ['Automne', 'Septembre à novembre', ['Cèdre de l’Atlas', 'Orange amère', 'Patchouli'], 'Soin ancrage', '#a4431b'],
];
const TEXTES_SAISONS = [
  'Il fait froid, on a besoin de chaleur. L’orange douce et la cannelle rappellent les marchés de Noël, le pin sylvestre apporte une note de forêt.',
  'On sort de l’hiver et on s’allège. L’eucalyptus et le citron sentent le propre et le grand air, le romarin réveille.',
  'Quand il fait chaud, on cherche le frais. La menthe poivrée donne une sensation glacée sur le cuir chevelu, la lavande adoucit.',
  'La rentrée est passée, on se pose. Le cèdre et le patchouli ont des parfums de bois et de terre, l’orange amère garde un peu de soleil.',
];
const saison = Math.floor(((new Date().getMonth() + 1) % 12) / 3), VUES = ['vapeur', 'analyse', 'gommage', 'massage'];
$('#cartes-saisons').innerHTML = SAISONS.map(([n, m, h, s], i) => `<article${i === saison ? ' class="ici"' : ''}><img src="film/${VUES[i]}.jpg" alt="" loading="lazy"><h3>${n}</h3><time>${m}${i === saison ? ', en ce moment' : ''}</time><p class="soin-saison">${s}</p><ul>${h.map(x => `<li>${x}</li>`).join('')}</ul><p>${TEXTES_SAISONS[i]}</p></article>`).join('');

// ---------- musique douce : au clic seulement (les navigateurs interdisent le son automatique) ----------
const zik = $('#musique'); let fondu, niveau = 0, zikVoulue = false;
function musique(on) { // l'iPhone ignore zik.volume (toujours 1) : on compte nous-mêmes, et la pause arrive quoi qu'il en soit en 0,4 s
  clearInterval(fondu); if (on) { zik.volume = niveau; zik.play().catch(() => { if (!zik.paused) return; zikVoulue = false; $('#zik').setAttribute('aria-pressed', false); }); }
  fondu = setInterval(() => {
    niveau = Math.min(.6, Math.max(0, niveau + (on ? .02 : -.075))); zik.volume = niveau;
    if (niveau === (on ? .6 : 0)) { clearInterval(fondu); if (!on) zik.pause(); }
  }, 50);
}
$('#zik').onclick = () => { zikVoulue = !zikVoulue; $('#zik').setAttribute('aria-pressed', zikVoulue); musique(zikVoulue); };
document.addEventListener('visibilitychange', () => { if (document.hidden) { clearInterval(fondu); niveau = 0; zik.pause(); } else if (zikVoulue) musique(true); });

// ---------- menu du téléphone ----------
const menu = on => { $('#tete').classList.toggle('ouvert', on); $('#menu').setAttribute('aria-expanded', on); $('#menu').setAttribute('aria-label', on ? 'Fermer le menu' : 'Ouvrir le menu'); };
$('#menu').onclick = () => menu(!$('#tete').classList.contains('ouvert'));
document.addEventListener('click', e => { if (!e.target.closest('#menu') && (e.target.closest('#nav a') || !e.target.closest('#tete'))) menu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#tete').classList.contains('ouvert')) { menu(false); $('#menu').focus(); } });

// ---------- photos de la cabine : flèches ----------
const mur = $('#mur'), [avantPhoto, apresPhoto] = $$('.fleche');
const bouts = () => { avantPhoto.disabled = mur.scrollLeft < 5; apresPhoto.disabled = mur.scrollLeft > mur.scrollWidth - mur.clientWidth - 5; };
const glisser = sens => { const pas = mur.children[1].offsetLeft - mur.children[0].offsetLeft; mur.scrollBy({ left: sens * pas * Math.max(1, Math.floor(mur.clientWidth / pas) - 1), behavior: bouge ? 'smooth' : 'auto' }); };
avantPhoto.onclick = () => glisser(-1); apresPhoto.onclick = () => glisser(1);
mur.addEventListener('scroll', bouts, { passive: true }); addEventListener('resize', bouts); bouts();

// ---------- chèque cadeau ----------
const fc = $('#form-cadeau'), carte = $('#carte');
function remplir() { $('#c-pour').textContent = fc.pour.value.trim() || '…'; $('#c-de').textContent = fc.de.value.trim() || '…'; $('#c-rituel').textContent = fc.rituel.value; carte.classList.remove('dos'); }
fc.oninput = remplir; remplir();
$('#retourner').onclick = () => carte.classList.toggle('dos');

// ---------- messages prêts à envoyer (aucun envoi automatique) ----------
const dlg = $('#message');
function proposer(texte, sujet) {
  const liens = () => {
    const t = encodeURIComponent($('#msg-texte').value);
    $('#msg-sms').href = 'sms:+33660384113?&body=' + t;
    $('#msg-mail').href = `mailto:andoraheadspa@gmail.com?subject=${encodeURIComponent(sujet)}&body=${t}`;
  };
  $('#msg-texte').value = texte; liens(); $('#msg-texte').oninput = liens; $('#msg-copie').textContent = 'Copier le texte'; dlg.showModal();
}
$('#msg-fermer').onclick = () => dlg.close();
$('#msg-copie').onclick = async e => {
  try { await navigator.clipboard.writeText($('#msg-texte').value); } catch { $('#msg-texte').select(); document.execCommand('copy'); }
  e.target.textContent = 'Texte copié';
};
const fr = $('#form-resa'), auj = new Date(); auj.setMinutes(auj.getMinutes() - auj.getTimezoneOffset()); fr.jour.min = auj.toISOString().slice(0, 10);
fr.onsubmit = e => {
  e.preventDefault();
  const j = new Date(fr.jour.value + 'T12:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  const m = fr.moment.value === 'Peu importe' ? '' : ` (${fr.moment.value.toLowerCase()})`;
  proposer(`Bonjour Andora, c’est ${fr.prenom.value.trim()}. J’aimerais réserver : ${fr.rituel.value}, le ${j}${m} si possible. Avez-vous une place ? Merci !`, 'Demande de réservation');
};
fc.onsubmit = e => {
  e.preventDefault(); const p = fc.pour.value.trim(), d = fc.de.value.trim();
  proposer(`Bonjour Andora, je voudrais offrir un chèque cadeau : ${fc.rituel.value}${p ? `, pour ${p}` : ''}${d ? `, de la part de ${d}` : ''}. Comment peut-on faire pour le règlement et la remise ? Merci !`, 'Chèque cadeau');
};

// ---------- arrivées en douceur ----------
if (bouge) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('la'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  $$('main section:not(.accueil,.pause) :is(h2,.intro,.soin-tete p,.blason,details,.options dt,.options dd,.cure-photo,.cartes-saisons article,.mur figure,.carte-zone,.offrir-form label,.avant-grille>div,address a)').forEach(x => { x.classList.add('arrive'); io.observe(x); });
}

// ---------- vidéos : chargées à l'approche, seules celles qu'on voit tournent ----------
const films = $$('.film').map(v => ({ v, z: v.closest('.etape,.accueil') })); let prevu = 0, enRoute = 0;
function defile() {
  prevu = 0; const H = innerHeight, y = scrollY, r = films.map(f => f.z.getBoundingClientRect());
  // part visible de chaque scène (une étape est cachée par la suivante) : une seule vidéo joue, la plus visible
  const part = films.map(({ z }, i) => Math.min(r[i].bottom, H, z.parentNode.id === 'scenes' && z.nextElementSibling ? r[i + 1].top : H) - Math.max(r[i].top, 0));
  const reine = document.hidden ? -1 : part.indexOf(Math.max(...part, 1));
  $('#tete').classList.toggle('colle', y > 40);
  films.forEach(({ v, z }, i) => {
    if (!v.dataset.pret && r[i].top < H * 2 && r[i].bottom > -H) { v.dataset.pret = 1; v.poster = `film/${v.dataset.film}.jpg`; if (bouge) v.src = `film/${v.dataset.film}${tel}.mp4`; }
    if (part[i] > 0 && r[i].top < H * .6) z.classList.add('vu');
    if (i === reine && bouge && !enRoute) { if (v.paused) v.play().catch(() => {}); } else if (!v.paused) v.pause();
  });
}
if (bouge) { const veille = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('dehors', !e.isIntersecting))); $$('.accueil,.decouvrir').forEach(x => veille.observe(x)); }
const planifier = () => { prevu ||= requestAnimationFrame(defile); };
// pendant le défilement la vidéo se fige (l'œil suit le mouvement de la page), elle repart 140 ms après
addEventListener('scroll', () => { clearTimeout(enRoute); enRoute = setTimeout(() => { enRoute = 0; planifier(); }, 140); planifier(); }, { passive: true }); addEventListener('resize', planifier); defile();
document.addEventListener('visibilitychange', () => { if (document.hidden && audio) son(false); defile(); });
