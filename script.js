const mainScreenItems = document.querySelectorAll('.main-screen-item');
const vagasContainer = document.getElementById("vagas_container");
const header = document.getElementById("head");
const vagasSearchInput = document.getElementById("vagas_search_input");

let vagasItems; 
const searchWrapper = document.getElementById("search_wrapper");

const candidaturaModal = document.getElementById('candidatura_modal');
const vagaTituloModal = document.getElementById('vaga_titulo_modal');
const formularioCandidatura = document.getElementById('formulario_candidatura');
const candidaturaFormContainer = document.getElementById('candidatura_form_container');

function getCandidaturasEnviadas() {
    const candidaturas = localStorage.getItem('candidaturasEnviadas');
    return candidaturas ? JSON.parse(candidaturas) : {};
}


function setCandidaturaEnviada(vagaID, vagaTitulo) {
    const candidaturas = getCandidaturasEnviadas();
    candidaturas[vagaID] = vagaTitulo; 
    localStorage.setItem('candidaturasEnviadas', JSON.stringify(candidaturas));
    
    applyCandidaturaStatus();
}

function applyCandidaturaStatus() {
    const candidaturas = getCandidaturasEnviadas();
    

    vagasItems = document.querySelectorAll('#vagas_container .vaga_item'); 

    vagasItems.forEach(item => {
        const vagaID = item.getAttribute('data-vaga-id');
        const vagaLinkContainer = item.querySelector('.vaga_links_container');
        
        const existingStatus = item.querySelector('.candidatura_status');
        if (existingStatus) {
            existingStatus.remove();
        }
        
        if (candidaturas[vagaID]) {
           
            const statusSpan = document.createElement('span');
            statusSpan.className = 'candidatura_status font';
            statusSpan.textContent = 'Candidatura Enviada!';
            
            const icon = document.createElement('span');
            icon.className = 'material-symbols-outlined icoP check_icon';
            icon.textContent = 'check_circle';
            statusSpan.prepend(icon);
         
            vagaLinkContainer.prepend(statusSpan);
          
            const linkInscricao = item.querySelector('.vaga_link:not([href="#"])');
            if (linkInscricao) {
                linkInscricao.style.display = 'none';
            }
        } else {

            const linkInscricao = item.querySelector('.vaga_link:not([href="#"])');
            if (linkInscricao) {
                linkInscricao.style.display = 'inline-block';
            }
        }
    });
}


function openMenu() {
    document.getElementById("menu_aba").style.display = "block";
}

function closeMenu() {
    document.getElementById("menu_aba").style.display = "none";
}



function openVagas() {
    
    mainScreenItems.forEach(item => {
        item.style.display = "none";
    });
    
    vagasContainer.style.display = "block";

    header.classList.add('vagas-active');
    
    vagasSearchInput.value = '';
    filterVagas(); 
    vagasSearchInput.focus();
}

function closeVagas() {
 
    header.classList.remove('vagas-active');

    vagasContainer.style.display = "none";
    
    
    mainScreenItems.forEach(item => {
        item.style.display = "block";
    });
}


let currentVagaID = null; 

function openCandidatura(vagaElement) {
    const vagaID = vagaElement.closest('.vaga_item').getAttribute('data-vaga-id');
    const vagaTitle = vagaElement.closest('.vaga_item').querySelector('.vaga_titulo').textContent;
    
    currentVagaID = vagaID;
    vagaTituloModal.textContent = vagaTitle;
    candidaturaModal.style.display = 'flex'; 
    
    formularioCandidatura.reset();
}

function closeCandidatura() {
    candidaturaModal.style.display = 'none'; 
    currentVagaID = null;
}

formularioCandidatura.addEventListener('submit', function(e) {
    e.preventDefault();
    
    if (!currentVagaID) {
        alert('Erro: ID da vaga não encontrado.');
        return;
    }
    
    const vagaTitle = vagaTituloModal.textContent;

    alert(`Candidatura para a vaga: "${vagaTitle}" enviada com sucesso!`);

    setCandidaturaEnviada(currentVagaID, vagaTitle);
    
    closeCandidatura();
});


function filterVagas() {
    const searchTerm = vagasSearchInput.value.toLowerCase().trim();


    vagasItems = document.querySelectorAll('#vagas_container .vaga_item'); 

    vagasItems.forEach(item => {
        const titulo = item.querySelector('.vaga_titulo').textContent.toLowerCase();
        const descricao = item.querySelector('.vaga_descricao').textContent.toLowerCase();
        
        
        if (titulo.includes(searchTerm) || descricao.includes(searchTerm)) {
            item.style.display = 'block'; 
        } else {
            item.style.display = 'none';
        }
    });
}


vagasSearchInput.addEventListener('input', filterVagas);


const root = document.documentElement;

function temaInatel() {
    root.classList.remove('tema-limao', 'tema-dark');
}

function temaLim() {
    root.classList.remove('tema-dark');
    root.classList.add('tema-limao');
}


function temaDark() {
    root.classList.remove('tema-limao');
    root.classList.add('tema-dark');
}


document.addEventListener('click', function(event) {
    const menuAba = document.getElementById('menu_aba');
    const menuButton = document.getElementById('menu');
    const vagasButton = document.getElementById('vagas_button'); 
    const perfilButton = document.getElementById('perfil');
    const searchHomeButton = document.getElementById('search_icon_home');

    if (menuAba.style.display === 'block' && 
        !menuAba.contains(event.target) && 
        !menuButton.contains(event.target) &&
        !perfilButton.contains(event.target) &&
        !vagasButton.contains(event.target) &&
        !searchHomeButton.contains(event.target)) {
        closeMenu();
    }
    
  
    if (candidaturaModal.style.display === 'flex' && 
        event.target === candidaturaModal) {
        closeCandidatura();
    }
});


document.addEventListener('DOMContentLoaded', () => {
    closeVagas(); 
  
    applyCandidaturaStatus(); 
});