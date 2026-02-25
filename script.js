// 1. Validação e Simulação de Envio do Formulário
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

contactForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o recarregamento da página

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const mensagem = document.getElementById('mensagem').value;

    // Validação simples
    if (nome && email && mensagem) {
        // Simulação de sucesso
        formMessage.innerHTML = `<p style="color: green;">Obrigado, ${nome}! Mensagem enviada com sucesso!</p>`;
        contactForm.reset(); // Limpa os campos
        alert("Mensagem enviada com sucesso!");
    } else {
        formMessage.innerHTML = `<p style="color: red;">Por favor, preencha todos os campos.</p>`;
    }
});

// 2. Alternar entre Tema Claro e Escuro
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    
    // Comentário: Salva a preferência ou apenas altera visualmente
    console.log("Tema alterado!");
});