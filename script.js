
const navbar = document.querySelector('.navbar');
const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');

// Navbar ao rolar
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// Menu mobile
toggle.addEventListener('click', () => {
  links.classList.toggle('open');
});

// Fechar menu ao selecionar uma seção
links.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    links.classList.remove('open');
  });
});

// Elementos aparecem durante o scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(element => {
  observer.observe(element);
});
