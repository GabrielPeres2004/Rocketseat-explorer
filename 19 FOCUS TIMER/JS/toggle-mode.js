let darkMode = true
const buttonToggle = document.getElementById('toggle-mode')

buttonToggle.addEventListener('click', (event) => {
    document.documentElement.classList.toggle('light')

    const mode = darkMode ? 'Lightmode' : "Darkmode"
    document.querySelector("span").textContent = `${mode} ativado`

    darkMode = !darkMode
})