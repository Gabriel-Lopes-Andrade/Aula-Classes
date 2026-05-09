
const elemento = {
 button: document.querySelector('button'),
 body: document.querySelector('body'),
 h1: document.querySelector('h1'),
};
elemento.button.addEventListener('click', () => {
 elemento.body.classList.toggle('dark-mode')
 elemento.button.classList.toggle('dark-mode');

    if(elemento.body.classList.contains("dark-mode")) {elemento.h1.innerText = "Modo Escuro ATIVADO";}
    else {
        elemento.h1.innerText = "Modo Escuro  DESATIVADO"
    }


        if(elemento.body.classList.contains("dark-mode")) {elemento.button.innerText = "Modo Escuro";}
    else {
        elemento.button.innerText = "Modo Claro"
    }



} 
     );

 
  