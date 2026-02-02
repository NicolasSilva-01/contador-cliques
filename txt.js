
let contagem = 0;

const mostrador = document.getElementById('contador');
const btnDiminuir = document.getElementById('diminuir');
const btnZerar = document.getElementById('zerar');
const btnAumentar = document.getElementById('aumentar');


function atualizarTela() {
    mostrador.textContent = contagem;

    
    if (contagem > 0) {
        mostrador.style.color = "green";
    } else if (contagem < 0) {
        mostrador.style.color = "red";
    } else {
        mostrador.style.color = "black";
    }
}

btnDiminuir.addEventListener('click', function() {
    contagem--; 
    atualizarTela();
});


btnZerar.addEventListener('click', function() {
    contagem = 0; 
    atualizarTela();
});


btnAumentar.addEventListener('click', function() {
    contagem++; 
    atualizarTela();
});