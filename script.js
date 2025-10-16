// Small enhancements (no external deps)
(function(){
  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if(id.length > 1){
        const el = document.querySelector(id);
        if(el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth'}); }
      }
    });
  });

  // Countdown to event (edit this date/time in ISO format)
  const EVENT_ISO = '2025-11-15T14:00:00+01:00'; // Europe/Paris (CET) example
  const cd = document.getElementById('countdown');
  function tick(){
    const now = new Date();
    const t = new Date(EVENT_ISO) - now;
    if(!cd) return;
    if(t <= 0){ cd.textContent = 'Le tournoi est en cours ou terminé.'; return; }
    const d = Math.floor(t/86400000);
    const h = Math.floor((t%86400000)/3600000);
    const m = Math.floor((t%3600000)/60000);
    cd.textContent = `Dans ${d} j ${h} h ${m} min`;
  }
  tick(); setInterval(tick, 60000);

  // Fake form submit
  const form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', () => {
      alert('Merci ! (démo) — Remplacez ce formulaire par votre solution préférée.');
    });
  }
})();