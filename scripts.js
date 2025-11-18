document.addEventListener('DOMContentLoaded', function () {
    var btnBuscar, txtCep, resposta, tblListagem

    btnBuscar = document.querySelector("#btnBuscar")
    txtCep = document.querySelector("#txtCep")
    resposta = document.querySelector("#resposta")
    tblListagem = document.querySelector("#tblListagem tbody");

    btnBuscar.addEventListener('click', function (event) {
        event.preventDefault()

        let url = `https://viacep.com.br/ws/${txtCep.value}/json`

        fetch(url)
            .then(resposta => {
                if (!resposta.ok) {
                    throw new Error(`Erro na consulta da API! status: ${resposta.status}`)
                }
                return resposta.json()
            })
            .then(dado => {
                let respostaHTML = `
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
                                class="me-2 bi bi-save"></i>Cadastrar</button>
                  </div>
                  </fieldset>
                `
                resposta.innerHTML = respostaHTML

                let btnCadastrar = document.querySelector('#btnCadastrar')
                btnCadastrar.addEventListener('click', function (event) {
                    event.preventDefault();
                    tblListagem.innerHTML += `
                    <tr>
                        <td>${dado.logradouro}</td>
                        <td>${dado.bairro}</td>
                        <td>${dado.localidade}</td>
                        <td>${dado.uf}</td>
                        <td>Brasil</td>
                    </tr>
                    `
                })
            })
    })

})
