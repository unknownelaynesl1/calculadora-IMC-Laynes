document.getElementById("form-imc").addEventListener("submit", function (event) {
  event.preventDefault();

  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value);
  const resultadoDiv = document.getElementById("resultado");

  if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
    resultadoDiv.innerHTML = "<p>Por favor, ingresa valores válidos de peso y altura.</p>";
    return;
  }

  const imc = peso / (altura * altura);
  const imcRedondeado = imc.toFixed(2);

  let interpretacion = "";
  if (imc < 18.5) {
    interpretacion = "Bajo peso";
  } else if (imc < 25) {
    interpretacion = "Peso normal / saludable";
  } else if (imc < 30) {
    interpretacion = "No obeso (rango de referencia 25.0 a 29.9)";
  } else if (imc < 35) {
    interpretacion = "Obeso grado 1";
  } else if (imc < 40) {
    interpretacion = "Obeso grado 2";
  } else {
    interpretacion = "Obeso grado 3";
  }

  resultadoDiv.innerHTML = `
    <p><strong>IMC:</strong> ${imcRedondeado}</p>
    <p><strong>Interpretación:</strong> ${interpretacion}</p>
  `;
});