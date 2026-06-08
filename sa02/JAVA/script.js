async function carregarPost() {

    const spinner = document.querySelector("#spinner");
    const erro = document.querySelector("#erro");

    spinner.style.display = "block";
    erro.innerText = "";

    try {

        const id = Math.floor(Math.random() * 100) + 1;

        const url = `https://jsonplaceholder.typicode.com/posts/${id}`;

        const resposta = await fetch(url);

        if (!resposta.ok) {
            throw new Error("Erro ao buscar post.");
        }

        const dados = await resposta.json();

        document.querySelector("#titulo").innerText = dados.title;
        document.querySelector("#conteudo").innerText = dados.body;

    } catch (erroApi) {

        document.querySelector("#erro").innerText =
            "Não foi possível carregar o post. Verifique sua conexão e tente novamente.";

        console.error("Erro:", erroApi);

    } finally {

        spinner.style.display = "none";

    }
}

document
    .querySelector("#btn-carregar")
    .addEventListener("click", carregarPost);