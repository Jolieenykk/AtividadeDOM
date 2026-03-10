import BotaoStatus from "./componentes/statusFilme.js"
import BotaoExcluir from "./componentes/excluirFilme.js"

const criarFilme = (evento) => {

evento.preventDefault()

const lista = document.querySelector("[data-list]")
const nomeInput = document.querySelector("[data-form-nome]")
const generoInput = document.querySelector("[data-form-genero]")

const nome = nomeInput.value
const genero = generoInput.value

const filme = document.createElement("li")
filme.classList.add("movie")

const info = document.createElement("div")
info.classList.add("movie-info")

const nomeFilme = document.createElement("p")
nomeFilme.classList.add("movie-name")
nomeFilme.innerText = nome

const generoFilme = document.createElement("span")
generoFilme.innerText = "Gênero: " + genero

const status = document.createElement("span")
status.classList.add("status")
status.innerText = "Não assistido"

info.appendChild(nomeFilme)
info.appendChild(generoFilme)
info.appendChild(status)

const botoes = document.createElement("div")
botoes.classList.add("buttons")

botoes.appendChild(BotaoStatus())
botoes.appendChild(BotaoExcluir())

filme.appendChild(info)
filme.appendChild(botoes)

lista.appendChild(filme)

nomeInput.value=""
generoInput.value=""

}

const novoFilme = document.querySelector("[data-form-button]")
novoFilme.addEventListener("click",criarFilme)