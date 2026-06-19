//getting the buttons
let displayQuant = document.getElementById("displayQuant")
let trashPerSecond = document.getElementById("trashPerSecond")


//cliker upgrade
//first
let upgradeCliker_first = document.getElementById("upgradeClikerFirst")
upgradeCliker_first.addEventListener("click", upgradeClikerFirst)

//second
let upgradeCliker_second = document.getElementById("upgradeClikerSecond")
upgradeCliker_second.addEventListener("click", upgradeClikerSecond)

//auto clikers upgrades
//first
let upgradeAutoCliker_first = document.getElementById("upgradeAutoClikerFirst")
upgradeAutoCliker_first.addEventListener("click", upgradeAutoClikerFirst)

//second
let upgradeAutoCliker_second = document.getElementById("upgradeAutoClikerSecond")
upgradeAutoCliker_second.addEventListener("click", upgradeAutoClikerSecond)

//auto clikers
//first
let autoColect_first = document.getElementById("autoColectFirst")
autoColect_first.addEventListener("click", autoColectFirst)

//second
let autoColect_second = document.getElementById("autoColectSecond")
autoColect_second.addEventListener("click", autoColectSecond)

//third
let autoColect_third = document.getElementById("autoColectThird")
autoColect_third.addEventListener("click", autoColectThird)

//fourth
let autoColect_fourth = document.getElementById("autoColectFourth")
autoColect_fourth.addEventListener("click", autoColectFourth)

//fifth
let autoColect_fifth = document.getElementById("autoColectFifth")
autoColect_fifth.addEventListener("click", autoColectFifth)

//variaveis principais
var trash = 0
var ClikerMultiplier = 1
var autoColect = 0


function displayQuantAtulize(){
    displayQuant.innerHTML = "<p>You Have: " + Math.floor(trash*100)/100 + "</p>"
    trashPerSecond.innerHTML = "<p>TPS: " + Math.floor(autoColect*100)/100 + "</p>"
}

//Creating the river
const river = document.getElementById("river");

//Random trash Generator
function generateLixo() {
    const lixo = document.createElement("div");
    lixo.classList.add("lixo");

    // Seleciona uma imagem aleatória
    const imagens = ['img/lixo1.png', 'img/lixo2.png', 'img/lixo3.png'];
    const imagemAleatoria = imagens[Math.floor(Math.random() * imagens.length)];
    lixo.style.backgroundImage = `url(${imagemAleatoria})`;

    // Posiciona aleatoriamente no rio
    const positionX = Math.random() * (river.offsetWidth - 100);
    lixo.style.left = positionX + 'px';
    lixo.style.top = (river.offsetHeight - 30) + 'px';

    // Ação ao clicar
    lixo.addEventListener("click", () => {
    trash = trash + (1 * ClikerMultiplier);
    displayQuantAtulize();

    // Aplica o fade-out
    lixo.style.opacity = '0';

    // Espera o tempo da transição antes de remover do DOM
    setTimeout(() => {
        lixo.remove();
    }, 500); // 500ms deve bater com o tempo de transição do CSS
});

    // Adiciona ao rio
    river.appendChild(lixo);

    // Move o lixo
    moveLixo(lixo);
}


//Function to move trash
function moveLixo(lixo) {
    let positionX = parseFloat(lixo.style.left);
    let positionY = parseFloat(lixo.style.top); // Começa do fundo
    const flowSpeed = 2;

    const interval = setInterval(() => {
        positionY -= 2; // Subida
        positionX += Math.sin(positionY / 50) * flowSpeed;

        lixo.style.top = positionY + 'px';
        lixo.style.left = positionX + 'px';

        if (positionY < 250) {
            lixo.style.opacity = 0;
            setTimeout(() => lixo.remove(), 500); // Remove quando sai por cima
        }
    }, 20);
}


let lixoInterval = setInterval(generateLixo, 1000); //Trash tick speed (1 sec)

//Check when off tab
document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        clearInterval(lixoInterval); // For the generation of waste
    } else {
        lixoInterval = setInterval(generateLixo, 1000); // Resumes waste generation
    }
});

let currentTab = 0;

    function updateTabs() {
        const tabs = document.querySelectorAll('.tab-row');
        tabs.forEach((tab, index) => {
            tab.classList.toggle('active', index === currentTab);
        });
    }

    function nextTab() {
        const tabs = document.querySelectorAll('.tab-row');
        currentTab = (currentTab + 1) % tabs.length; // Avança ou reinicia
        updateTabs();
    }

    function prevTab() {
        const tabs = document.querySelectorAll('.tab-row');
        currentTab = (currentTab - 1 + tabs.length) % tabs.length; // Volta ou vai para a última
        updateTabs();
    }