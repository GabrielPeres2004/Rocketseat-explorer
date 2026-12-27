let numberOne = Number(prompt('Digite um número'))
let numberTWO = Number(prompt('Digite o segundo número'))

let sum = numberOne + numberTWO
let sub = numberOne - numberTWO
let multi = numberOne * numberTWO
let divi = numberOne / numberTWO
let rest =  numberOne % numberTWO


alert(`A soma dos números é ${sum} `)
alert(`A subtração dos números é  ${sub}`)
alert(`A multiplicação dos números é ${multi} `)
alert(`A divisão dos números é  ${(divi).toFixed(2)}`)
alert(`O resto dos dois números é ${rest}`)


if(sum % 2 === 0){
    alert("Este número é par: " + sum)
} else{
    alert("Este número é ímpar: " + sum)
}

if(numberOne == numberTWO){
    alert("Os números inseridos são iguais")
} else{
    alert("Os números inseridos são diferentes")
}