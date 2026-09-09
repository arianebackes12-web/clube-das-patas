// Exibe a mensagem de confirmação após o envio do formulário
function confirmarAgendamento()
{
    const nome = document.getElementById("nome").value;
    const nomepet = document.getElementById("nomepet").value;

    document.getElementById("mensagem").innerHTML =
        "Cadastro realizado com sucesso! " +
        nome +
        ", o agendamento de " +
        nomepet +
        " foi registrado.";
}

// Atualiza a data e a hora exibidas na página inicial
function atualiza_data()
{
    var data = new Date();

    document.getElementById("hora").innerHTML =
        data.toLocaleDateString() + " " + data.toLocaleTimeString();
}

// Executa a atualização da data e hora a cada segundo
setInterval(atualiza_data, 1000);