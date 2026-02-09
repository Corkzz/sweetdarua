// ============================================
// SWEET DA RUA - SCRIPT
// ============================================

// Configuração de feedback
const FEEDBACK_STORAGE_KEY = 'sweetdarua_feedbacks';

// Inicializar
document.addEventListener('DOMContentLoaded', function() {
    setupNavigation();
    setupFeedbackForm();
    displayStoredFeedbacks();
});

// ============================================
// NAVEGAÇÃO
// ============================================
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active de todos
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Adiciona active ao clicado
            this.classList.add('active');
            
            // Scroll suave
            const sectionId = this.getAttribute('data-section');
            const element = document.getElementById(sectionId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// ============================================
// FORMULÁRIO DE FEEDBACK
// ============================================
function setupFeedbackForm() {
    const form = document.getElementById('feedbackForm');
    const message = document.getElementById('feedbackMessage');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Coletar dados
        const feedback = {
            id: Date.now(),
            nome: document.getElementById('nome').value,
            ondeCOmProu: document.getElementById('onde-comprou').value,
            horario: document.getElementById('horario').value,
            produto: document.getElementById('produto').value,
            qualidade: document.getElementById('qualidade').value,
            preco: document.getElementById('preco').value,
            atendimento: document.getElementById('atendimento').value,
            comentario: document.getElementById('comentario').value,
            data: new Date().toLocaleDateString('pt-BR')
        };
        
        // Validar
        if (!feedback.nome || !feedback.ondeCOmProu || !feedback.horario || 
            !feedback.produto || !feedback.qualidade || !feedback.preco || 
            !feedback.atendimento) {
            alert('Por favor, preencha todos os campos obrigatórios.');
            return;
        }
        
        // Salvar
        saveFeedback(feedback);
        
        // Mostrar mensagem de sucesso
        message.style.display = 'block';
        form.style.display = 'none';
        
        // Limpar formulário
        form.reset();
        
        // Mostrar novo feedback
        displayStoredFeedbacks();
        
        // Voltar ao normal após 3 segundos
        setTimeout(() => {
            message.style.display = 'none';
            form.style.display = 'block';
        }, 3000);
    });
}

// Salvar feedback no localStorage
function saveFeedback(feedback) {
    let feedbacks = localStorage.getItem(FEEDBACK_STORAGE_KEY);
    feedbacks = feedbacks ? JSON.parse(feedbacks) : [];
    
    feedbacks.push(feedback);
    localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(feedbacks));
}

// Exibir feedbacks armazenados
function displayStoredFeedbacks() {
    const feedbacksList = document.getElementById('feedbacksList');
    let feedbacks = localStorage.getItem(FEEDBACK_STORAGE_KEY);
    feedbacks = feedbacks ? JSON.parse(feedbacks) : [];
    
    // Limpar lista
    feedbacksList.innerHTML = '';
    
    if (feedbacks.length === 0) {
        feedbacksList.innerHTML = '<p style="text-align: center; color: #999;">Ainda não há feedbacks. Seja o primeiro a deixar o seu! 🎉</p>';
        return;
    }
    
    // Reverter para mostrar os mais recentes primeiro
    feedbacks = feedbacks.reverse();
    
    feedbacks.forEach(feedback => {
        const feedbackElement = createFeedbackElement(feedback);
        feedbacksList.appendChild(feedbackElement);
    });
}

// Criar elemento de feedback
function createFeedbackElement(feedback) {
    const div = document.createElement('div');
    div.className = 'feedback-item';
    
    const stars = (count) => '⭐'.repeat(count);
    
    let html = `
        <div class="feedback-header">
            <span class="feedback-nome">${feedback.nome}</span>
            <span class="feedback-stars">${stars(feedback.atendimento)}</span>
        </div>
        <div class="feedback-local">${feedback.produto} • ${feedback.ondeCOmProu} • ${feedback.horario}</div>
    `;
    
    if (feedback.comentario) {
        html += `<div class="feedback-comentario">"${feedback.comentario}"</div>`;
    }
    
    div.innerHTML = html;
    return div;
}

// ============================================
// FEEDBACK FAKE PARA TESTES (Adicione isso para popular inicialmente)
// ============================================
function addSampleFeedbacks() {
    const sampleFeedbacks = [
        {
            id: 1,
            nome: 'Maria Silva',
            ondeCOmProu: 'Praça Central',
            horario: '15:30',
            produto: 'Brownie',
            qualidade: '5',
            preco: '5',
            atendimento: '5',
            comentario: 'Que brownie maravilhoso! Ainda está quente, você vê que foi feito com cuidado.',
            data: '15/02/2024'
        },
        {
            id: 2,
            nome: 'João Pedro',
            ondeCOmProu: 'Centro',
            horario: '19:45',
            produto: 'Brigadeiro',
            qualidade: '4',
            preco: '4',
            atendimento: '5',
            comentario: 'Brigadeiro cremoso e gostoso! Lucas é super educado.',
            data: '14/02/2024'
        },
        {
            id: 3,
            nome: 'Ana Costa',
            ondeCOmProu: 'Saída da Escola',
            horario: '12:15',
            produto: 'Brownie',
            qualidade: '5',
            preco: '4',
            atendimento: '5',
            comentario: 'Compro direto! Meu filho adora. Já é cliente fiel.',
            data: '13/02/2024'
        }
    ];
    
    localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(sampleFeedbacks));
    displayStoredFeedbacks();
}

// Descomente a linha abaixo para adicionar feedbacks de teste na primeira vez
// Se o localStorage estiver vazio, adicionar amostras
if (!localStorage.getItem(FEEDBACK_STORAGE_KEY)) {
    addSampleFeedbacks();
}

// ============================================
// ATUALIZAR NAVEGAÇÃO AO FAZER SCROLL
// ============================================
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === current) {
            link.classList.add('active');
        }
    });
});

console.log('✓ Sweet da Rua iniciado com sucesso!');
