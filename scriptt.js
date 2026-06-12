<!DOCTYPE html>
// Mensagem impactante
function mostrarMensagem() {

  alert(
    "🌱 Cada árvore preservada é um passo para um planeta mais saudável!"
  );

}

// CONTADOR

let numero = 0;

function atualizarContador(){

  numero += 10;

  document.getElementById("contador").innerText = numero;

}

setInterval(atualizarContador,1000);

// FORMULÁRIO

document
.getElementById("formulario")
.addEventListener("submit",function(event){

  event.preventDefault();

  alert("✅ Mensagem enviada com sucesso!");

});