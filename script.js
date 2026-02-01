window.alert('Oi!')

let nome = window.prompt('Qual é o seu nome?')
window.alert('Olá, ' + nome + '!')

// Coloca o nome dentro do HTML
document.getElementById('nome').textContent = nome

// Botão da Netflix
document.getElementById('meuBotao').addEventListener('click', function () {
    window.location.href = 'https://www.netflix.com'
})g