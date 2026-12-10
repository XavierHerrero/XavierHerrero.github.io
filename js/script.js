// Tema clar o fosc, desat amb localStorage
const botoTema = document.querySelector('#tema');

function aplicaTema(fosc) {
  document.documentElement.dataset.tema = fosc ? 'fosc' : 'clar';
  botoTema.setAttribute('aria-pressed', fosc);
}

aplicaTema(localStorage.getItem('tema') === 'fosc');

botoTema.addEventListener('click', () => {
  const fosc = document.documentElement.dataset.tema !== 'fosc';
  aplicaTema(fosc);
  localStorage.setItem('tema', fosc ? 'fosc' : 'clar');
});

// Formulari demostratiu: només arriba aquí si les dades són vàlides
const formulari = document.querySelector('#formulari');
if (formulari) {
  formulari.addEventListener('submit', (event) => {
    event.preventDefault();
    document.querySelector('#resultat').textContent =
      'Dades correctes. És una demostració: no s’ha enviat cap missatge.';
    formulari.reset();
  });
}

// Visor d'imatges ampliades
const visor = document.querySelector('#visor');
if (visor) {
  const gran = document.createElement('img');
  document.querySelectorAll('.ampliar img').forEach((imatge) => {
    imatge.parentElement.addEventListener('click', () => {
      gran.src = imatge.src;
      gran.alt = imatge.alt;
      visor.append(gran);
      visor.showModal();
    });
  });
}