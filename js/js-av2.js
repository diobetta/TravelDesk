class PacoteViagem {
    #nomePacote;
    #cidadeSaida;
    #destino;
    #quantidadeDiarias;
    #vagasDisponiveis;

    constructor(nomePacote, cidadeSaida, destino, quantidadeDiarias, vagasDisponiveis) {
        this.#nomePacote = nomePacote;
        this.#cidadeSaida = cidadeSaida;
        this.#destino = destino;
        this.#quantidadeDiarias = quantidadeDiarias;
        this.#vagasDisponiveis = vagasDisponiveis;
    }

    get nomePacote() {
        return this.#nomePacote;
    }

    get cidadeSaida() {
        return this.#cidadeSaida;
    }

    get destino() {
        return this.#destino;
    }

    get quantidadeDiarias() {
        return this.#quantidadeDiarias;
    }

    get vagasDisponiveis() {
        return this.#vagasDisponiveis;
    }

    liberarVagas(quantidadeLiberada) {
        this.#vagasDisponiveis = this.#vagasDisponiveis + quantidadeLiberada;
    }

    reservarVagas(quantidadeSolicitada) {
        let novaDisponibilidade = this.#vagasDisponiveis - quantidadeSolicitada;
        if (novaDisponibilidade < 0) {
            return false;
        }
        this.#vagasDisponiveis = novaDisponibilidade;
        return true;
    }
}

// LOGIN DO USUÁRIO

function entrarSistema() {
    let email = document.getElementById("txtEmail").value;
    let senha = document.getElementById("txtSenha").value;
    let emailCadastrado = sessionStorage.getItem("emailUsuario");
    let senhaCadastrada = sessionStorage.getItem("senhaUsuario");
    let mensagem = document.getElementById("txtMensagem");

    if (email == "" || senha == "") {
        mensagem.innerText = "Preencha o e-mail e a senha.";
    } else if (emailCadastrado == null || senhaCadastrada == null) {
        mensagem.innerText = "Nenhum usuário cadastrado.";
    } else if (email == emailCadastrado && senha == senhaCadastrada) {
        sessionStorage.setItem("usuarioLogado", email);
        location.replace("menu.html");
    } else {
        mensagem.innerText = "E-mail ou senha incorretos.";
    }
}

// ENCERRAMENTO DO SISTEMA

function encerrarSistema() {
    let email = sessionStorage.getItem("emailUsuario");
    sessionStorage.clear();

    if (email != null) {
        sessionStorage.setItem("emailEncerramento", email);
    }

    location.replace("encerrar.html");
}

// CADASTRO DO USUÁRIO

function cadastrarUsuario() {
    let email = document.getElementById("txtEmail").value;
    let senha = document.getElementById("txtSenha").value;
    let mensagem = document.getElementById("txtMensagem");

    if (email == "" || senha == "") {
        mensagem.innerText = "Preencha o e-mail e a senha.";
        mensagem.className = "mensagem erro";
    } else {
        sessionStorage.clear();
        sessionStorage.setItem("emailUsuario", email);
        sessionStorage.setItem("senhaUsuario", senha);
        mensagem.innerText = "Usuário cadastrado com sucesso!";
        mensagem.className = "mensagem sucesso";
    }
}

// VERIFICAÇÃO DA SESSÃO

function verificarSessao() {
    let usuarioLogado = sessionStorage.getItem("usuarioLogado");
    if (usuarioLogado == null) {
        location.replace("index.html");
        return false;
    } else {
        document.getElementById("txtUsuario").innerText = usuarioLogado;
        return true;
    }
}

// RETORNO PARA O LOGIN

function voltarLogin() {
    sessionStorage.clear();
    location.replace("index.html");
}

// REGISTRO DO PACOTE DE VIAGEM

function registrarPacote() {
    if (verificarSessao() == false) {
        return;
    }

    let nomePacote = document.getElementById("txtNomePacote").value; // Capturar o campo HTML
    let cidadeSaida = document.getElementById("txtCidadeSaida").value;
    let destino = document.getElementById("txtDestino").value;
    let quantidadeDiarias = document.getElementById("txtQuantidadeDiarias").value;
    let vagasDisponiveis = document.getElementById("txtVagasDisponiveis").value;
    let mensagem = document.getElementById("txtMensagem");

    if (nomePacote == "" || cidadeSaida == "" || destino == "" ||
        quantidadeDiarias == "" || vagasDisponiveis == "") {
        mensagem.innerText = "Preencha todos os campos.";
        mensagem.className = "mensagem erro";
    } else if (isNaN(quantidadeDiarias) || isNaN(vagasDisponiveis)) {
        mensagem.innerText = "Informe quantidades numéricas.";
        mensagem.className = "mensagem erro";
    } else if (Number(quantidadeDiarias) < 1 ||
               Number(quantidadeDiarias) % 1 != 0) {
        mensagem.innerText = "Informe uma quantidade inteira e positiva de diárias.";
        mensagem.className = "mensagem erro";
    } else if (Number(vagasDisponiveis) < 0 ||
               Number(vagasDisponiveis) % 1 != 0) {
        mensagem.innerText = "Informe uma quantidade inteira de vagas, igual ou superior a zero.";
        mensagem.className = "mensagem erro";
    } else {
        const pacoteViagem = new PacoteViagem( // Enviar ao constructor
            nomePacote,
            cidadeSaida,
            destino,
            Number(quantidadeDiarias),
            Number(vagasDisponiveis)
        );
        sessionStorage.setItem("nomePacote", pacoteViagem.nomePacote); // Armazenar na sessão / recuperar pelo getter
        sessionStorage.setItem("cidadeSaida", pacoteViagem.cidadeSaida);
        sessionStorage.setItem("destino", pacoteViagem.destino);
        sessionStorage.setItem("quantidadeDiarias", pacoteViagem.quantidadeDiarias);
        sessionStorage.setItem("vagasDisponiveis", pacoteViagem.vagasDisponiveis);
        mensagem.innerText = "Pacote registrado com sucesso!";
        mensagem.className = "mensagem sucesso";
    }
}

// RECUPERAÇÃO DO PACOTE CADASTRADO

function recuperarPacote() {
    let nomePacote = sessionStorage.getItem("nomePacote");
    if (nomePacote == null) {
        return null;
    }

    const pacoteViagem = new PacoteViagem(
        nomePacote,
        sessionStorage.getItem("cidadeSaida"),
        sessionStorage.getItem("destino"),
        Number(sessionStorage.getItem("quantidadeDiarias")),
        Number(sessionStorage.getItem("vagasDisponiveis"))
    );

    return pacoteViagem;
}

// CARREGAMENTO DAS PÁGINAS DE MOVIMENTAÇÃO

function carregarMovimentacao() {
    if (verificarSessao() == false) {
        return null;
    }

    const pacoteViagem = recuperarPacote();

    if (pacoteViagem == null) {
        document.getElementById("txtMensagem").innerText =
            "Nenhum pacote cadastrado. Registre um pacote primeiro.";
        document.getElementById("txtMensagem").className =
            "mensagem erro";
        document.getElementById("btnMovimentar").disabled = true;
        return null;
    }

    document.getElementById("txtNomePacote").innerText =
        pacoteViagem.nomePacote;
    document.getElementById("txtRota").innerText =
        pacoteViagem.cidadeSaida + " → " + pacoteViagem.destino;
    document.getElementById("txtVagasDisponiveis").innerText =
        pacoteViagem.vagasDisponiveis;
    return pacoteViagem;
}

// LIBERAÇÃO DE VAGAS

function liberarDisponibilidade() {
    const pacoteViagem = carregarMovimentacao();
    if (pacoteViagem == null) {
        return;
    }

    let quantidadeLiberada =
        document.getElementById("txtQuantidade").value;
    let mensagem = document.getElementById("txtMensagem");

    if (quantidadeLiberada == "") {
        mensagem.innerText = "Informe a quantidade de vagas.";
        mensagem.className = "mensagem erro";
    } else if (isNaN(quantidadeLiberada)) {
        mensagem.innerText = "Informe uma quantidade numérica.";
        mensagem.className = "mensagem erro";
    } else if (Number(quantidadeLiberada) <= 0 ||
               Number(quantidadeLiberada) % 1 != 0) {
        mensagem.innerText = "Informe uma quantidade inteira e positiva.";
        mensagem.className = "mensagem erro";
    } else {
        pacoteViagem.liberarVagas(Number(quantidadeLiberada));
        sessionStorage.setItem(
            "vagasDisponiveis",
            pacoteViagem.vagasDisponiveis
        );
        document.getElementById("txtVagasDisponiveis").innerText =
            pacoteViagem.vagasDisponiveis;
        mensagem.innerText = "Vagas liberadas com sucesso!";
        mensagem.className = "mensagem sucesso";
        document.getElementById("txtQuantidade").value = "";
    }
}

// RESERVA DE VAGAS

function efetuarReserva() {
    const pacoteViagem = carregarMovimentacao();
    if (pacoteViagem == null) {
        return;
    }

    let quantidadeSolicitada =
        document.getElementById("txtQuantidade").value;
    let mensagem = document.getElementById("txtMensagem");

    if (quantidadeSolicitada == "") {
        mensagem.innerText = "Informe a quantidade de vagas.";
        mensagem.className = "mensagem erro";
    } else if (isNaN(quantidadeSolicitada)) {
        mensagem.innerText = "Informe uma quantidade numérica.";
        mensagem.className = "mensagem erro";
    } else if (Number(quantidadeSolicitada) <= 0 ||
               Number(quantidadeSolicitada) % 1 != 0) {
        mensagem.innerText = "Informe uma quantidade inteira e positiva.";
        mensagem.className = "mensagem erro";
    } else {
        if (pacoteViagem.reservarVagas(Number(quantidadeSolicitada))) {
            sessionStorage.setItem(
                "vagasDisponiveis",
                pacoteViagem.vagasDisponiveis
            );
            document.getElementById("txtVagasDisponiveis").innerText =
                pacoteViagem.vagasDisponiveis;
            mensagem.innerText = "Reserva realizada com sucesso!";
            mensagem.className = "mensagem sucesso";
            document.getElementById("txtQuantidade").value = "";
        } else {
            mensagem.innerText = "Vagas insuficientes para realizar a reserva.";
            mensagem.className = "mensagem erro";
        }
    }
}

// CONSULTA DO PACOTE DE VIAGEM

function consultarPacote() {
    if (verificarSessao() == false) {
        return;
    }

    const pacoteViagem = recuperarPacote(); //reconstruir o objeto da classe

    if (pacoteViagem == null) {
        document.getElementById("txtMensagem").innerText =
            "Nenhum pacote cadastrado. Registre um pacote primeiro.";
        document.getElementById("txtMensagem").className =
            "mensagem erro";
        return;
    }

    document.getElementById("txtNomePacote").value = //preencher o campo HTML
        pacoteViagem.nomePacote;

    document.getElementById("txtCidadeSaida").value =
        pacoteViagem.cidadeSaida;

    document.getElementById("txtDestino").value =
        pacoteViagem.destino;

    document.getElementById("txtQuantidadeDiarias").value =
        pacoteViagem.quantidadeDiarias;

    document.getElementById("txtVagasDisponiveis").value =
        pacoteViagem.vagasDisponiveis;
}