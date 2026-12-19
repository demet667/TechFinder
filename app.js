(() => {
  'use strict';

  // IMPORTANT : remplacez par votre vraie adresse e-mail.
  const CONTACT_EMAIL = 'contact@exemple.fr';

  const $ = (id) => document.getElementById(id);

  /* Calendrier décoratif du hero */
  const cal = $('cal');
  if (cal) {
    const plan = { 2: 't1', 4: 't2', 5: 't1', 9: 't3', 11: 't1', 12: 't2', 16: 't1', 18: 't3', 19: 't2', 23: 't1', 25: 't2' };
    let html = ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d) => `<span class="h">${d}</span>`).join('');
    for (let i = 1; i <= 28; i++) {
      const t = plan[i];
      html += `<div class="d ${t ? 'has ' + t : ''}"><span>${i}</span>${t ? '<i></i>' : ''}</div>`;
    }
    cal.innerHTML = html;
  }

  /* Navigation : ombre, menu mobile, retour en haut */
  const nav = $('nav'), burger = $('burger'), menu = $('menu'), toTop = $('toTop');
  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 8);
    toTop.hidden = window.scrollY < 700;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => window.scrollTo({ top: 0 }));

  /* Apparition douce des sections */
  const items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('in'));
  }

  /* Boutons qui présélectionnent un service dans le formulaire */
  document.querySelectorAll('[data-service]').forEach((a) => {
    a.addEventListener('click', () => { $('cService').value = a.dataset.service; });
  });

  /* Démonstration : bibliothèque de modèles rédactionnels (pas d'IA) */
  const hooks = {
    promo: {
      chaleureux: ['{o} : un petit coup de pouce pour votre semaine.', 'Ça fait plaisir de vous le dire : {o}.'],
      elegant: ['{o}. Une attention que nous avons plaisir de vous offrir.', 'À découvrir dès maintenant : {o}.'],
      dynamique: ['C’est le moment ! {o}.', 'Top départ : {o}. À vous de jouer.']
    },
    nouveaute: {
      chaleureux: ['Nous avons une nouvelle qui nous fait sourire : {o}.', 'On vous l’annonce avec impatience : {o}.'],
      elegant: ['Nouveauté : {o}.', 'Nous sommes heureux de présenter {o}.'],
      dynamique: ['Du nouveau chez nous : {o} !', 'Ça bouge : {o}. Venez voir.']
    },
    evenement: {
      chaleureux: ['Notez la date, on vous attend : {o}.', 'Un rendez-vous à partager avec nous : {o}.'],
      elegant: ['Nous avons le plaisir de vous convier : {o}.', 'À vos agendas : {o}.'],
      dynamique: ['Ça arrive ! {o}.', 'Un événement à ne pas manquer : {o}.']
    },
    fidelisation: {
      chaleureux: ['Merci d’être là, vraiment. En remerciement : {o}.', 'Parce que vous comptez pour nous : {o}.'],
      elegant: ['Pour vous remercier de votre fidélité : {o}.', 'Une attention réservée à nos clients : {o}.'],
      dynamique: ['Merci la team ! Pour vous : {o}.', 'Un cadeau pour les habitués : {o} !']
    }
  };
  const bodies = {
    restaurant: ['Une cuisine préparée avec soin, pour partager un vrai bon moment à table.', 'Des produits choisis, une carte qui évolue et une table qui vous attend.'],
    coiffure: ['Notre équipe prend le temps d’écouter vos envies pour une coiffure qui vous ressemble.', 'Conseils personnalisés, gestes précis : repartez avec un style qui vous va.'],
    boutique: ['Des pièces sélectionnées une à une, à retrouver en boutique.', 'Venez les voir de près : chaque article a été choisi avec attention.'],
    institut: ['Un moment rien qu’à vous, dans une ambiance calme et soignée.', 'Des soins pensés pour vous, par une équipe à votre écoute.'],
    boulangerie: ['Fabriqué sur place, chaque jour, avec des gestes de métier.', 'Du pain, des douceurs, et le plaisir de pousser la porte.']
  };
  const closings = {
    promo: ['Passez nous voir, on vous attend.', 'À saisir en boutique, sans trop tarder.'],
    nouveaute: ['Venez la découvrir sur place.', 'Dites-nous en commentaire ce que vous en pensez.'],
    evenement: ['Réservez la date et parlez-en autour de vous.', 'Un message en privé pour réserver votre place.'],
    fidelisation: ['Merci de votre confiance, elle compte énormément.', 'Parlez-en à un proche : on s’occupe du reste.']
  };
  const tags = {
    restaurant: '#restaurant #cuisinemaison #produitslocaux',
    coiffure: '#coiffure #salondecoiffure #coupe',
    boutique: '#commerceindependant #shoplocal #boutique',
    institut: '#institut #soins #beaute',
    boulangerie: '#boulangerie #patisserie #faitmaison'
  };

  const form = $('demoForm'), result = $('dResult'), copyBtn = $('dCopy');
  let count = 0, current = '';
  const clean = (s) => s.trim().replace(/[.!\s]+$/, '');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const offer = clean($('dOffer').value);
    if (!offer) { $('dOffer').focus(); return; }
    const sector = $('dSector').value, goal = $('dGoal').value, tone = $('dTone').value;
    const v = count++ % 2;
    const hook = hooks[goal][tone][v].replace('{o}', offer);
    current = [hook, bodies[sector][v], closings[goal][v], tags[sector]].join('\n\n');
    result.textContent = current;
    result.classList.add('ready');
    copyBtn.disabled = false;
    copyBtn.textContent = 'Copier le texte';
  });

  copyBtn.addEventListener('click', async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(current); ok = true; } catch (_) {
      const t = document.createElement('textarea');
      t.value = current; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
      t.remove();
    }
    copyBtn.textContent = ok ? 'Texte copié' : 'Copie impossible, sélectionnez le texte';
    setTimeout(() => { copyBtn.textContent = 'Copier le texte'; }, 2200);
  });

  /* Contact : préparation d'un e-mail (aucun envoi serveur) */
  $('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = (id) => $(id).value.trim();
    const subject = `Demande LocalPilot Studio : ${v('cService')} (${v('cName')})`;
    const body = [
      `Commerce : ${v('cName')}`,
      `Secteur : ${v('cSector')}`,
      `E-mail : ${v('cMail')}`,
      `Service souhaité : ${v('cService')}`,
      '',
      v('cMsg')
    ].join('\n');
    $('cStatus').textContent = 'Votre messagerie devrait s’ouvrir avec le message prêt à envoyer. Vérifiez-le puis envoyez-le.';
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();
