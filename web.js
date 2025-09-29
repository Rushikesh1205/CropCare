/* script.js
   Slider + Sidebar menu
   ----------------------
   Features:
   - Slider auto-plays every 2s
   - Pauses on hover
   - Dots clickable
   - Sidebar toggles when clicking menu image button
   - Sidebar closes on outside click or when link clicked
*/

/* ---------- SLIDER ---------- */
(function() {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dots  = Array.from(document.querySelectorAll('.dot'));
  const sliderEl = document.getElementById('slider');

  if (!slides.length) return; // exit if no slides

  let current = 0;
  let interval = null;
  const INTERVAL_MS = 2000; // 2 seconds

  function showSlide(index){
    if (index < 0 || index >= slides.length) return;
    slides.forEach((s,i) => s.classList.toggle('active', i === index));
    dots.forEach((d,i) => d.classList.toggle('active', i === index));
    current = index;
  }

  function nextSlide(){
    showSlide((current + 1) % slides.length);
  }

  function startAuto(){
    stopAuto();
    interval = setInterval(nextSlide, INTERVAL_MS);
  }
  

  function stopAuto(){
    if (interval) {
      clearInterval(interval);
      interval = null;
    }
  }

  // Right menu toggle
const profileBtn = document.querySelector('.header-right .profile-img');
const rightMenu = document.getElementById('right-menu');

profileBtn.addEventListener('click', (e) => {
  e.preventDefault();
  rightMenu.classList.toggle('active');
});

// Close on outside click
document.addEventListener('click', (ev) => {
  if (!rightMenu.classList.contains('active')) return;
  if (rightMenu.contains(ev.target) || profileBtn.contains(ev.target)) return;
  rightMenu.classList.remove('active');
});

// Close on link click
rightMenu.addEventListener('click', (ev) => {
  if (ev.target.tagName === 'A') rightMenu.classList.remove('active');
});


  // Init
  showSlide(0);
  startAuto();

  // Pause on hover
  if (sliderEl) {
    sliderEl.addEventListener('mouseenter', stopAuto);
    sliderEl.addEventListener('mouseleave', startAuto);
  }

  // Dots clickable
  dots.forEach(d => {
    d.addEventListener('click', () => {
      const idx = Number(d.dataset.index);
      if (!Number.isNaN(idx)) showSlide(idx);
    });
  });
})();

/* ---------- SIDEBAR MENU ---------- */
(function() {
  const menuBtn = document.getElementById('menu-btn'); // menu image button
  const sidebar = document.getElementById('sidebar'); // sidebar container

  if (!menuBtn || !sidebar) return; // skip if not found

  function toggleSidebar(e) {
    if (e) e.preventDefault();
    sidebar.classList.toggle('active');
  }

  // Toggle when clicking the menu button
  menuBtn.addEventListener('click', toggleSidebar);

  // Close sidebar on outside click
  document.addEventListener('click', (ev) => {
    if (!sidebar.classList.contains('active')) return;
    if (sidebar.contains(ev.target) || menuBtn.contains(ev.target)) return;
    sidebar.classList.remove('active');
  });

  // Close sidebar when clicking a link
  sidebar.addEventListener('click', (ev) => {
    const target = ev.target;
    if (target.tagName === 'A' && target.getAttribute('href')) {
      sidebar.classList.remove('active');
    }


  });

})();



