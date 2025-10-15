// Efeito de rolagem suave para navegação
const links = document.querySelectorAll('.nav-links a');
links.forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Efeito de animação nos cards ao aparecer na tela
const cards = document.querySelectorAll('.card');
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.2 });
cards.forEach(card => observer.observe(card));

// Animação CSS para os cards
const style = document.createElement('style');
style.innerHTML = `
.card { opacity: 0; transform: translateY(40px); transition: opacity 0.7s, transform 0.7s; }
.card.show { opacity: 1; transform: translateY(0); }
`;
document.head.appendChild(style);

// Validação simples do formulário de contato
const form = document.querySelector('.form-contato');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Mensagem enviada com sucesso! Em breve entraremos em contato.');
        form.reset();
    });
}

// Menu responsivo (dropdown/hamburger)
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelector('.nav-links');
const menuBtn = document.createElement('button');
menuBtn.className = 'menu-btn';
menuBtn.innerHTML = '<span></span><span></span><span></span>';
navbar.insertBefore(menuBtn, navLinks);

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    menuBtn.classList.toggle('open');
});

// Fechar menu ao clicar em um link (mobile)
links.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuBtn.classList.remove('open');
    });
});

// Destacar menu ativo conforme a seção visível
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    let scrollY = window.pageYOffset;
    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 80;
        const sectionId = current.getAttribute('id');
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            document.querySelector('.nav-links a[href="#' + sectionId + '"]').classList.add('active');
        } else {
            document.querySelector('.nav-links a[href="#' + sectionId + '"]').classList.remove('active');
        }
    });
});
