import * as el from './elements.js'
import * as actions from './actions.js'

el.form.addEventListener('submit', (event) =>{
    event.preventDefault()

    const weight = el.inputWeight.value
    const height = el.inputHeight.value
    const result = actions.calculateIMC(weight, height)

    const showAlertError = actions.notANumber(weight) || actions.notANumber(height)

    if(showAlertError){
        actions.errorOpen()
        return
    }
    
    actions.errorClose()


    el.resultIMC.textContent = `Seu IMC é de ${result}`
    actions.modalOpen()

})

el.buttonClose.addEventListener('click', () => {
    actions.modalClose()
})

window.addEventListener('keydown', (event) => {
    if(event.key === "Escape"){
        actions.modalClose()
    }

})


el.inputWeight.oninput = () => actions.errorClose()
el.inputHeight.oninput = () => actions.errorClose()