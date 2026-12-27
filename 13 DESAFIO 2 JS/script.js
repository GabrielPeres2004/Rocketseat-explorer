let studants = [
    {
        name: "Gabriel",
        nota1: 10,
        nota2: 10
    },

    {
        name: "Ana Julia",
        nota1: 2.5,
        nota2: 4
    }

]

function calculate(nota1 ,nota2){
    let media = (nota1 + nota2) / 2
    return media

}



for(let student of studants){
    MediaIndividual = calculate(student.nota1, student.nota2)
    let ResultadoFinal = MediaIndividual > 7  ? 'Parabéns pela sua aprovação' : 'Infelizmente não foi dessa vez. Estude mais'



    alert(`A média do aluno(a) ${student.name} é: ${MediaIndividual}
${ResultadoFinal}`)
    
}

    
