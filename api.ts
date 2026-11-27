interface Filme {
    id: number;
    titulo: string;
    nota: number;
}

const formFilmes = document.getElementById("form-filmes") as HTMLFormElement;
const inputFilmes = document.getElementById("titulo-filme") as HTMLInputElement;
const inputNota = document.getElementById("nota-filme") as HTMLInputElement;
const statusElement = document.getElementById("status") as HTMLElement;
const listaElement = document.getElementById("lista-filmes") as HTMLElement;
const contadorElement = document.getElementById("contador-filmes") as HTMLElement;
const ordenarSelect = document.getElementById("ordenar-filmes") as HTMLSelectElement;
const apiBadge = document.getElementById("api-badge") as HTMLElement;
const apiStatusText = document.getElementById("api-status-text") as HTMLElement;

let filmesCache: Filme[] = [];

function formatarNota(nota: number): string {
    return nota.toFixed(1).replace(".", ",");
}

function atualizarContador(total: number) {
    const numero = String(total).padStart(2, "0");
    contadorElement.textContent = `${numero} ${total === 1 ? "filme" : "filmes"}`;
}

function renderizarFilmes() {
    listaElement.innerHTML = "";
    const criterio = ordenarSelect.value;

    const listaOrdenada = [...filmesCache];
    if (criterio === "maior-nota") {
        listaOrdenada.sort((a, b) => b.nota - a.nota);
    } else if (criterio === "az") {
        listaOrdenada.sort((a, b) => a.titulo.localeCompare(b.titulo));
    } else {
        listaOrdenada.sort((a, b) => b.id - a.id);
    }

    atualizarContador(listaOrdenada.length);

    listaOrdenada.forEach((filme) => {
        const li = document.createElement("li");
        li.className = "filme-card";

        // Lado esquerdo: ícone degradê + título
        const infoDiv = document.createElement("div");
        infoDiv.className = "filme-info";
        infoDiv.innerHTML = `
            <div class="filme-thumb">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
            </div>
            <span class="filme-titulo">${filme.titulo}</span>
        `;

        // Lado direito: nota + botões
        const direitaDiv = document.createElement("div");
        direitaDiv.className = "filme-direita";

        const notaDiv = document.createElement("div");
        notaDiv.className = "filme-nota";
        notaDiv.innerHTML = `
            <span class="nota-valor">${formatarNota(filme.nota)}</span>
            <span class="nota-estrela">★</span>
            <span class="nota-total">/ 10</span>
        `;

        const btnEditar = document.createElement("button");
        btnEditar.className = "btn-acao btn-editar";
        btnEditar.innerHTML = `
            <span class="icon-box">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
                </svg>
            </span>
            <span>Editar</span>
        `;
        btnEditar.addEventListener("click", async () => {
            const novoTitulo = prompt("Novo título:", filme.titulo);
            const novaNota = prompt("Nova nota:", String(filme.nota));

            if (novoTitulo && novaNota) {
                try {
                    await fetch(`/api/filmes/${filme.id}`, {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            titulo: novoTitulo,
                            nota: Number(novaNota)
                        })
                    });
                    await carregarFilmes();
                } catch (erro) {
                    statusElement.textContent = "Erro ao editar o filme";
                }
            }
        });

        const btnExcluir = document.createElement("button");
        btnExcluir.className = "btn-acao btn-excluir";
        btnExcluir.innerHTML = `
            <span class="icon-box">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
            </span>
            <span>Excluir</span>
        `;
        btnExcluir.addEventListener("click", async () => {
            try {
                await fetch(`/api/filmes/${filme.id}`, {
                    method: "DELETE"
                });
                await carregarFilmes();
            } catch (erro) {
                statusElement.textContent = "Erro ao excluir o filme";
            }
        });

        const acoes = document.createElement("div");
        acoes.className = "acoes";
        acoes.appendChild(btnEditar);
        acoes.appendChild(btnExcluir);

        direitaDiv.appendChild(notaDiv);
        direitaDiv.appendChild(acoes);

        li.appendChild(infoDiv);
        li.appendChild(direitaDiv);
        listaElement.appendChild(li);
    });
}

async function carregarFilmes() {
    statusElement.textContent = "Carregando filmes...";

    try {
        const resposta = await fetch("/api/filmes");
        filmesCache = await resposta.json();

        apiBadge.classList.remove("offline");
        apiStatusText.textContent = "API ONLINE";

        statusElement.innerHTML = `
            <span class="status-dot"></span>
            <span>Catálogo carregado</span>
            <span class="status-check">✓</span>
        `;

        renderizarFilmes();
    } catch (erro) {
        apiBadge.classList.add("offline");
        apiStatusText.textContent = "API OFFLINE";
        statusElement.textContent = "Erro ao carregar os filmes";
    }
}

ordenarSelect.addEventListener("change", renderizarFilmes);

formFilmes.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    const titulo = inputFilmes.value;
    const nota = Number(inputNota.value);

    try {
        await fetch("/api/filmes", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ titulo, nota })
        });
        inputFilmes.value = "";
        inputNota.value = "";
        await carregarFilmes();
    } catch (erro) {
        statusElement.textContent = "Erro ao cadastrar o filme";
    }
});

carregarFilmes();