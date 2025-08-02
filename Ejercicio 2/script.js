function calcularPromedio() {
      let suma = 0;
      let cantidad = 4;
      for (let i = 1; i <= cantidad; i++) {
        let nota;
        do {
          nota = parseFloat(prompt(`Ingresa la calificación ${i} (0-100):`));
        } while (isNaN(nota) || nota < 0 || nota > 100);
        suma += nota;
      }
      const promedio = suma / cantidad;
      const estado = promedio >= 61 ? "Aprobado" : "Reprobado";
      document.getElementById("resultado").textContent =
        `Promedio: ${promedio.toFixed(2)} - Estado: ${estado}`;
    }