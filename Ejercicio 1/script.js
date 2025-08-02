  function verificarCifras() {
      const input = document.getElementById("numero").value;
      const mensaje = document.getElementById("mensaje");
      const num = parseInt(input);
      if (isNaN(num) || num < 0) {
        mensaje.textContent = "Por favor, ingresa un número entero positivo.";
        return;
      }
      const cifras = num.toString().length;
      if (cifras === 1) {
        mensaje.textContent = "El número es de 1 cifra.";
      } else if (cifras === 2) {
        mensaje.textContent = "El número es de 2 cifras.";
      } else if (cifras === 3) {
        mensaje.textContent = "El número es de 3 cifras.";
      } else {
        mensaje.textContent = "Error: El número es mayor de 3 cifras.";
      }
    }