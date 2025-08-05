let contador = 0;

function sumar() {
  contador += 1;
  if (contador === 3) contador = 0;
}

function restar() {
  contador -= 1;
  if (contador === -1) contador = 2;
}

function cambiarContenido() {
  const imagen = document.getElementById("imagen");
  const titulo = document.getElementById("titulo");
  
  imagen.style.opacity = 0.2;

  setTimeout(function() {
    imagen.style.opacity = 1;

    switch (contador) {
      case 0:
        imagen.src = '101.jpeg';
        titulo.innerHTML = "La familia Completa";
        break;
      case 1:
        imagen.src = '102.jpeg';
        titulo.innerHTML = "Regalos navideños";
        break;
      case 2:
        imagen.src = '103.jpeg';
        titulo.innerHTML = "Renos con su trineo";
        break;
    }
  }, 125);
}

