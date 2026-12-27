const screen1 = document.querySelector(".screen1");
const screen2 = document.querySelector(".screen2");

const inputNumber = document.getElementById("inputNumber");

const btnTry = document.getElementById("btnTry");
const btnAgain = document.getElementById("btnReset");

let randomNumber = Math.round(Math.random() * 10);
let xAtttempts = 1;

function tryAgain(event) {
  event.preventDefault(); 

  if (Number(inputNumber.value) == randomNumber) {
    toggleScreen()
    screen2.querySelector(".screen2 h2").innerText = `Acertou em ${xAtttempts} Tentativas`;
  } else if(Number(inputNumber.value) < 0 || Number(inputNumber.value) > 10) {
     alert(`Digite um numero entre 0 a 10`)
  }

  inputNumber.value = "" 
  xAtttempts++
}

function btnAgainClick(){
  toggleScreen()
  xAtttempts = 1
  randomNumber = Math.round(Math.random() * 10)
}

function toggleScreen() {
  screen1.classList.toggle("hide");
  screen2.classList.toggle("hide");
}

function keyDown(e) {
  if(e.key == 'Enter' && screen1.classList.contains('hide')) {
    btnAgainClick()
  }
}

btnTry.addEventListener("click", tryAgain);
btnAgain.addEventListener("click", btnAgainClick);
document.addEventListener("keydown", keyDown)
