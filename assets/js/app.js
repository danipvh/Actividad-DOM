// REPETIR LA PALBRA
function repetirPalabra() {

  const palabra = document.getElementById("palabra").value;
  const veces = document.getElementById("veces").value;

  let resultado = "";

  for (let i = 0; i < veces; i++) {
    resultado += palabra + " ";
  }

  document.getElementById("resultadoRepetir").textContent = resultado;
}



// CAMBIAR EL COLOR DE FONDO DEL TEXTO
function aplicarColor() {

  const colorSeleccionado = document.getElementById("color").value;

  document.getElementById("textoColor").style.backgroundColor = colorSeleccionado;
}



// CALCULAR 
function calcular() {

  const n1 = Number(document.getElementById("num1").value);
  const n2 = Number(document.getElementById("num2").value);

  const suma = n1 + n2;
  const resta = n1 - n2;
  const multiplicacion = n1 * n2;
  const division = n1 / n2;

  const total = suma + resta + multiplicacion + division;

  document.getElementById("resultadoCalculo").innerHTML =
    `${n1} + ${n2} = ${suma}<br>
     ${n1} - ${n2} = ${resta}<br>
     ${n1} * ${n2} = ${multiplicacion}<br>
     ${n1} / ${n2} = ${division}<br>
     La suma de los resultados es ${total}`;
}



// INVERTIR PALABRA
function invertirTexto() {

  const texto = document.getElementById("textoInvertir").value;

  const textoInvertido = texto.split("").reverse().join("");

  document.getElementById("resultadoInvertir").textContent = textoInvertido;
}
