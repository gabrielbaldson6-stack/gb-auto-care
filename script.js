let servicoSelecionado = "";

function selecionarServico(servico) {
    servicoSelecionado = servico;

    document.getElementById("formulario").style.display = "block";

    document.getElementById("servicoEscolhido").innerHTML =
        "Serviço escolhido: <b>" + servico + "</b>";

    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
    });
}

function confirmarAgendamento() {

    let nome = document.getElementById("nome").value;
    let telefone = document.getElementById("telefone").value;
    let placa = document.getElementById("placa").value;
    let data = document.getElementById("data").value;
    let hora = document.getElementById("hora").value;

    if(nome == "" || telefone == "" || placa == "" || data == ""){
        alert("Preencha todos os campos.");
        return;
    }

    let mensagem =
`🚗 NOVO AGENDAMENTO - GB AUTO CARE

👤 Nome: ${nome}

📱 WhatsApp: ${telefone}

🚘 Placa: ${placa}

🧽 Serviço: ${servicoSelecionado}

📅 Data: ${data}

⏰ Horário: ${hora}`;

    document.getElementById("resultado").style.display = "block";
    document.getElementById("resultado").innerHTML = mensagem.replace(/\n/g,"<br>");

}