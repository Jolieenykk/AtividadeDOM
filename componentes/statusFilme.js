const BotaoStatus = () => {

const botaoStatus = document.createElement("button")
botaoStatus.classList.add("status-button")

botaoStatus.innerText = "Assistido"

botaoStatus.addEventListener("click", alterarStatus)

return botaoStatus

}

const alterarStatus = (evento) => {

const botao = evento.target
const filme = botao.parentElement.parentElement

filme.classList.toggle("assistido")

const status = filme.querySelector(".status")

if(status.innerText === "Não assistido"){
status.innerText = "Assistido"
}else{
status.innerText = "Não assistido"
}

}

export default BotaoStatus