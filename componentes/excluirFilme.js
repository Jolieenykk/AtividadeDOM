const BotaoExcluir = () => {

const botaoExcluir = document.createElement("button")
botaoExcluir.classList.add("delete-button")

const imagem = document.createElement("img")
imagem.src="https://cdn-icons-png.flaticon.com/512/1214/1214428.png"

botaoExcluir.appendChild(imagem)

botaoExcluir.addEventListener("click", deletarFilme)

return botaoExcluir

}

const deletarFilme = (evento) => {

const botao = evento.target.closest("button")
const filme = botao.parentElement.parentElement

filme.remove()

}

export default BotaoExcluir