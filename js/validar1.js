
window.addEventListener('DOMContentLoaded', function() {
   const form = document.getElementById("formInversion");
   const resultado = document.getElementById("Resultado");
   const tasa = 0.2;

   form.addEventListener("submit", function(event) {
      event.preventDefault();
      const capital = parseFloat(document.getElementById("capital").value);
      if (capital <= 0) {
         resultado.textContent = "Por favor, ingresa un capital válido.";
         return;
      }
      const ganancia = capital * tasa;
      const total = capital + ganancia;
      resultado.textContent = `Su ganancia en un mes será de $${ganancia.toFixed(2)} y el total en la cuenta será $${total.toFixed(2)}.`;
   });
});