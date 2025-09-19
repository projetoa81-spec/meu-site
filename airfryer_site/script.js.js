// Função principal para compra
function comprarAgora() {
    alert('🔥 Redirecionando para o pagamento seguro!\n\nEm breve você receberá seu e-book com 50 receitas deliciosas na Airfryer por apenas R$ 9,90!');
}

// Carrossel de depoimentos
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');

function showTestimonial(index) {
    testimonials.forEach(t => t.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    if (testimonials[index]) {
        testimonials[index].classList.add('active');
        dots[index].classList.add('active');
        currentTestimonial = index;
    }
}

function nextTestimonial() { showTestimonial((currentTestimonial + 1) % testimonials.length); }
function startAutoPlay() { setInterval(() => { nextTestimonial(); }, 5000); }

// Timer de urgência real (15 minutos)
function startCountdown(duration) {
    let timer = duration;
    setInterval(() => {
        let minutes = parseInt(timer / 60, 10);
        let seconds = parseInt(timer % 60, 10);
        document.getElementById('countdown-timer').textContent =
          `⏰ Oferta expira em ${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
        if (--timer < 0) timer = 0;
    }, 1000);
}

// Inicialização
window.addEventListener('DOMContentLoaded', function() {
    setTimeout(startAutoPlay, 3000);
    startCountdown(15 * 60);
});