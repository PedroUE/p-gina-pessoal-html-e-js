
const alternadorTema = document.getElementById('alternador-tema');


const corpoPagina = document.body;

alternadorTema.addEventListener('click', () => {
    
    corpoPagina.classList.toggle('dark-mode');


    if (corpoPagina.classList.contains('dark-mode')) {
        alternadorTema.textContent = '🌙';
        alternadorTema.setAttribute('aria-label', 'Alternar para modo claro');
    } else {
        alternadorTema.textContent = '☀️'; 
        alternadorTema.setAttribute('aria-label', 'Alternar para modo escuro');
    }
});