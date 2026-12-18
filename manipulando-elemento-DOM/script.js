const html = document.querySelector('html')
const focoButton = document.querySelector('.app__card-button--foco')
const curtoButton = document.querySelector('.app__card-button--curto')
const longoButton = document.querySelector('.app__card-button--longo')
const botaoIniciar = document.querySelector('.app__card-primary-button')

/**pode manupular os objetos em tela, exercicio 2 */
const displayTempo = document.querySelector('#timer');
const banner = document.querySelector('.app__image');
const titulo = document.querySelector('.app__title')

/**
 * temporizador
 */
const duracaoFoco = 1500; 
const duracaoDescansoCurto = 300; 
const duracaoDescansoLongo = 900;


focoButton.addEventListener('click', () => {
    html.setAttribute('data-contexto', 'foco')
})

curtoButton.addEventListener('click', () => {
    html.setAttribute('data-contexto', 'descanso-curto')
})

longoButton.addEventListener('click', () => {
    html.setAttribute('data-contexto', 'descanso-longo')
})