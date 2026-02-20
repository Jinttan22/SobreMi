/**
 * PORTAFOLIO UNIFICADO - DAVID MEDINA
 * Este archivo centraliza animaciones, scrollers y el sistema de modales.
 */

// --- 1. FUNCIONES DE MODAL (GLOBALES) ---
// Estas funciones se encargan de abrir los proyectos internos en el iframe.

window.openProject = function(url, title) {
    const modal = document.getElementById("project-modal");
    const iframe = document.getElementById("project-iframe");
    const modalTitle = document.getElementById("modal-title");

    if (modal && iframe) {
        // Actualizamos título y fuente del iframe
        if (modalTitle) modalTitle.innerText = title;
        iframe.src = url; 

        // Mostramos el modal y bloqueamos el scroll del fondo
        modal.style.display = "flex"; 
        document.body.style.overflow = "hidden";
        
        console.log("Abriendo proyecto: " + url);
    } else {
        console.error("Error: Elementos del modal no encontrados en el DOM.");
    }
};

window.closeModal = function() {
    const modal = document.getElementById("project-modal");
    const iframe = document.getElementById("project-iframe");

    if (modal && iframe) {
        modal.style.display = "none";
        iframe.src = ""; // Limpiamos para detener procesos internos
        document.body.style.overflow = "auto";
    }
};

// Cerrar si el usuario hace clic fuera del contenido del modal
window.onclick = function(event) {
    const modal = document.getElementById("project-modal");
    if (event.target == modal) {
        window.closeModal();
    }
};

// --- 2. LÓGICA DE INTERFAZ (ANIMACIONES Y SCROLLERS) ---

document.addEventListener("DOMContentLoaded", function() {
    
    // A. Botón "Ver mi trabajo" (Hero Section)
    const showPortfolioBtn = document.getElementById('show-portfolio-btn');
    const heroSection = document.getElementById('hero-section');
    const mainContent = document.getElementById('main-content');

    if (showPortfolioBtn && heroSection && mainContent) {
        showPortfolioBtn.addEventListener('click', () => {
            heroSection.classList.add('hidden');
            mainContent.classList.add('visible');
            setTimeout(() => {
                heroSection.style.display = 'none';
            }, 500);
        });
    }

    // B. Animaciones al hacer Scroll (Intersection Observer)
    const animatedElements = document.querySelectorAll('.animate');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animation = entry.target.getAttribute('data-animation');
                if (animation) entry.target.classList.add(animation);
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(el => observer.observe(el));

    // C. Configuración de Scrollers de Herramientas
    const programmingTools = [
        { name: 'React', url: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg' },
        { name: 'VS Code', url: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/vscode/vscode-original.svg' },
        { name: 'Python', url: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg' },
        { name: 'Java', url: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg' },
        { name: 'JavaScript', url: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg' },
        { name: 'HTML5', url: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg' },
        { name: 'CSS3', url: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg' },
        { name: 'Git', url: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg' },
        { name: 'GitHub', url: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/github/github-original.svg' }
    ];

    const editingTools = [
        { name: 'Photoshop', url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Adobe_Photoshop_CC_icon.svg/2101px-Adobe_Photoshop_CC_icon.svg.png' },
        { name: 'DaVinci', url: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/DaVinci_Resolve_Studio.png' },
        { name: 'Canva', url: 'https://freelogopng.com/images/all_img/1656733637logo-canva-png.png' },
        { name: 'Adobe Premiere', url: 'https://cdn.worldvectorlogo.com/logos/adobe-premiere-pro-cc-1430-vector-svg-.svg' },
        { name: 'FL Studio', url: 'https://www.freelogovectors.net/wp-content/uploads/2023/01/fl-studio-logo-freelogovectors.net_.png' }
    ];

    function populateScroller(scrollerId, toolsArray) {
        const scrollerInner = document.getElementById(scrollerId);
        if (!scrollerInner) return;

        toolsArray.forEach(tool => {
            const toolItem = document.createElement('div');
            toolItem.className = 'tool-item';
            toolItem.innerHTML = `
                <img src="${tool.url}" alt="${tool.name}">
                <span class="tool-name">${tool.name}</span>
            `;
            scrollerInner.appendChild(toolItem);
        });

        // Duplicar elementos para el efecto de scroll infinito
        const scrollerContent = Array.from(scrollerInner.children);
        scrollerContent.forEach(item => {
            const duplicatedItem = item.cloneNode(true);
            duplicatedItem.setAttribute('aria-hidden', true);
            scrollerInner.appendChild(duplicatedItem);
        });
    }

    populateScroller('programming-tools-scroller', programmingTools);
    populateScroller('editing-tools-scroller', editingTools);
});