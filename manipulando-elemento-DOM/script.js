const html = document.querySelector('html')
const focoButton = document.querySelector('.app__card-button--foco')
const curtoButton = document.querySelector('.app__card-button--curto')
const longoButton = document.querySelector('.app__card-button--longo')
const botaoIniciar = document.querySelector('.app__card-primary-button')
const botoes = document.querySelectorAll('.app__card-button')
const musicaFocoInput = document.querySelector('#alternar-musica')
const startPauseButton = document.querySelector('#start-pause')

/**
 * importar musica para o script
 */
const musica = new Audio('./sons/luna-rise-part-one.mp3')
const musicaTemporizadorZerado = new Audio('./sons/beep.mp3')
const musicaPlay = new Audio('./sons/play.wav')
const musicaPause = new Audio('./sons/pause.mp3')
musica.loop = true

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

let tempoDecorridoEmSegundos = 5
let intervaloId = null


musicaFocoInput.addEventListener('change', () => {
    if (musica.paused) {
        musica.play()
    } else {
        musica.pause()
    }
    /**musica.currentTime = 10; // Move para 10 segundos no áudio
    musica.volume = 0.5; // Define o volume para metade (50%) 
    */
})


focoButton.addEventListener('click', () => {
    alterarContexto('foco')
    focoButton.classList.add('active')
})

curtoButton.addEventListener('click', () => {
    alterarContexto('descanso-curto')
    curtoButton.classList.add('active')

})

longoButton.addEventListener('click', () => {
    alterarContexto('descanso-longo')
    longoButton.classList.add('active')
})

function alterarContexto(contexto) {
    botoes.forEach(function (contexto) {
        contexto.classList.remove('active')
    })
    html.setAttribute('data-contexto', contexto)
    banner.setAttribute('src', `./imagens/${contexto}.png`)
    switch (contexto) {
        case "foco":
            titulo.innerHTML = `
            Otimize sua produtividade,<br>
                <strong class="app__title-strong">mergulhe no que importa.</strong>
            `
            break;
        case "descanso-curto":
            titulo.innerHTML = `
            Que tal dar uma respirada?<br>
            <strong class="app__title-strong">Faça uma pausa curta!</strong>
            `
            break;
        case "descanso-longo":
            titulo.innerHTML = `
            Hora de voltar à superfície.<br>
            <strong class="app__title-strong">Faça uma pausa longa.</strong>
            `
            break;
        default:
            break;
    }
}

const contagemRegressica = () => {
    if (tempoDecorridoEmSegundos <= 0) {
        musicaTemporizadorZerado.play()
        alert('Tempo finalizado')
        zerar()
        tempoDecorridoEmSegundos = 5
        return
    }
    tempoDecorridoEmSegundos -= 1
    console.log('Temporizador: ' + tempoDecorridoEmSegundos)
}

startPauseButton.addEventListener('click', iniciarOuPausar)

function iniciarOuPausar() {
    musicaPlay.play()
    if (intervaloId) {
        musicaPause.play()
        zerar()
        return
    }
    intervaloId = setInterval(contagemRegressica,1000) //recebe o valor em milisegundos
}

function zerar() {
    clearInterval(intervaloId)
    intervaloId = null
}