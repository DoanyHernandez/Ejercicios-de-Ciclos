  function calcularSueldos() {
      let sumaOriginal = 0;
      let sumaNueva = 0;
      let sueldo;

      while (true) {
        sueldo = parseFloat(prompt("Ingresa el sueldo del empleado (o -1 para terminar):"));
        if (sueldo === -1) break;
        if (isNaN(sueldo) || sueldo < 0) continue;
        let aumento = sueldo < 1000 ? sueldo * 0.15 : sueldo * 0.12;
        let nuevoSueldo = sueldo + aumento;
        sumaOriginal += sueldo;
        sumaNueva += nuevoSueldo;
        alert(
          `Sueldo actual: Q${sueldo.toFixed(2)}\nAumento: Q${aumento.toFixed(2)}\nNuevo sueldo: Q${nuevoSueldo.toFixed(2)}`
        );
      }
      document.getElementById("resultado-sueldos").textContent =
        `Total sueldos antiguos: Q${sumaOriginal.toFixed(2)} | Total sueldos nuevos: Q${sumaNueva.toFixed(2)}`;
    }