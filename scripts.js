var btnBuscar, txtCep, resposta, tblListagem

document.addEventListener('DOMContentLoaded', function () {

    lerCampos()
    listagemCep()
    btnBuscar.addEventListener('click', function (event) {
        event.preventDefault()
        consultarApi()

    })

})

function lerCampos() {
    btnBuscar = document.querySelector("#btnBuscar")
    txtCep = document.querySelector("#txtCep")
    resposta = document.querySelector("#resposta")
    tblListagem = document.querySelector("#tblListagem tbody")
}

function consultarApi() {
    let url = `https://viacep.com.br/ws/${txtCep.value}/json`

    fetch(url)
        .then(resposta => {
            if (!resposta.ok) {
                throw new Error(`Erro na consulta da API! status: ${resposta.status}`)
            }
            return resposta.json()
        })
        .then(dado => {

            resposta.innerHTML = popularResultado(dado)

            let btnCadastrar = document.querySelector('#btnCadastrar')
            btnCadastrar.addEventListener('click', function (event) {
                event.preventDefault()
                listagemCep()
                enviarServidor(dado)
            })
        })
        .catch(erro => {
            if (erro) {
                resposta.innerHTML = `<p><strong class="text-danger">Ocorreu um erro:</strong> ${erro}.</p>`
                console.error("Ocorreu um erro: ", erro)
            }
        })
}

function enviarServidor(dado) {
    fetch("backend/api.php", {
        method: "POST",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(dado)
    })
        .then(resposta => {
            if (!resposta.ok) {
                throw new Error(`Erro na consulta da API do servidor! status: ${resposta.status}`)
            }
            return resposta.json()
        })
        .then(dado => {
            console.log("Resposta do servidor", dado)

            if (dado.status === "erro") {
                resposta.innerHTML = `<p><strong class="text-danger">Erro:</strong> ${dado.mensagem}</p>`
            } else {
                resposta.innerHTML = `<p><strong class="text-success">Sucesso:</strong> ${dado.mensagem}</p>`
                listagemCep()
            }
        })
        .catch(erro => {
            resposta.innerHTML = `<p><strong class="text-danger">Ocorreu um erro:</strong> ${erro.message}</p>`
            console.error("Ocorreu um erro: ", erro)
        })

}

function listagemCep() {
    fetch('backend/api.php/?opcao=listar')
        .then(response => response.json())
        .then(dado => {
            tblListagem.innerHTML = popularTabela(dado.dado)
        })
        .catch(erro => {
            resposta.innerHTML = `<p><strong class="text-danger">Ocorreu um erro:</strong> ${erro}.</p>`
            console.error("Ocorreu um erro: ", erro)
        })
}

function popularResultado(dado) {
    return `
                <fieldset style="border: 1px solid #ccc; padding: 16px; border-radius: 8px;">
                <legend class="fw-bold">Informações de Localização</legend>
                  <ul class="list-unstyled">
                    <li><strong>Endereço:</strong> <span>${dado.logradouro}</span></li>
                    <li><strong>Bairro:</strong> <span>${dado.bairro}</span></li>
                    <li><strong>Cidade:</strong> <span>${dado.localidade}</span></li>
                    <li><strong>Estado:</strong> <span>${dado.uf}</span></li>
                    <li><strong>País:</strong> <span>Brasil</span></li>
                  </ul>
                  <div class="container-fluid text-center mt-4">
                    <button class="btn btn-success" id="btnCadastrar"><i
                                class="me-2 bi bi-send"></i>Enviar</button>
                  </div>
                  </fieldset>
                `
}

function popularTabela(dados) {
    if (!Array.isArray(dados) || dados.length === 0) {
        return `
      <tr>
        <td colspan="5" class="text-center text-danger">Arquivo cep vazio</td>
      </tr>
    `
    }

    return dados.map(dado => `
    <tr>
      <td>${dado.logradouro}</td>
      <td>${dado.bairro}</td>
      <td>${dado.localidade}</td>
      <td>${dado.uf}</td>
      <td>Brasil</td>
    </tr>
  `).join('')

}