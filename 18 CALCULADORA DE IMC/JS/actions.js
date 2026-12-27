import * as el from './elements.js'

export function calculateIMC(weight, height){
    return (weight / ((height / 100 ) **2 )).toFixed(2)
}

export function modalOpen(){
    el.modal.classList.add('open')
}

export function modalClose(){
    el.modal.classList.remove('open')
}

export function notANumber(value){
    return isNaN(value) || value == ""
}

export function errorOpen(){
    el.alertError.classList.add('open')
}

export function errorClose(){
    el.alertError.classList.remove('open')
}