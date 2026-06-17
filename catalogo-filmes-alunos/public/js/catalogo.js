// ============================================================
// 🎯 TODO 7: fetch GET — carregarFilmes(genero)
// Chamar /api/filmes?genero=... → exibirFilmes(json.dados)
// ============================================================
async function carregarFilmes(genero = 'todos') {
  async function carregarFilmes(genero) {
    // Constrói a URL dinamicamente com o parâmetro de busca
    const url = `/api/filmes?genero=${encodeURIComponent(genero)}`;
  
    try {
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`Erro na requisição: ${response.status}`);
      }
  
      // Aguarda a conversão para JSON
      const json = await response.json();
  
      // Executa as funções de renderização com os dados corretos
      exibirFilmes(json.dados);
      exibirTotal(json.total);
  
    } catch (erro) {
      console.error("Falha ao carregar filmes:", erro);
    }
  }
  
}

// ============================================================
// 🎯 TODO 8: Exibir filmes no DOM
// document.getElementById("lista").innerHTML = filmes.map(...)
// ============================================================
function exibirFilmes(filmes) {
  function exibirFilmes(filmes) {
    const container = document.getElementById("lista-filmes");
  
    // Caso não existam filmes, exibe uma mensagem amigável
    if (!filmes || filmes.length === 0) {
      container.innerHTML = "<p>Nenhum filme encontrado para este gênero.</p>";
      return;
    }
  
    // Renderiza a lista de cartões utilizando Template Literals
    container.innerHTML = filmes.map(filme => `
      <div class="filme-card" id="filme-${filme.id}">
        <h3>${filme.titulo}</h3>
        <p><strong>Diretor:</strong> ${filme.diretor}</p>
        <p><strong>Ano:</strong> ${filme.ano}</p>
        <p><strong>Nota:</strong> ⭐ ${filme.nota}</p>
        <button class="btn-remover" onclick="deletar('${filme.id}', this)">
          Remover
        </button>
      </div>
    `).join("");
  }
  
}
function exibirTotal(total) {
  document.getElementById("total").textContent = total;
}

// ============================================================
// 🎯 TODO 9: fetch POST — criarFilme(event)
// event.preventDefault() + method POST + headers + body
// ============================================================
async function criarFilme(event) {
  event.preventDefault();
  async function criarFilme(event) {
    // 1. preventDefault: Evita o recarregamento padrão da página pelo formulário
    event.preventDefault();
  
    const formulario = event.target;
    
    // Captura os dados dos campos do formulário de forma dinâmica
    const dadosFormulario = new FormData(formulario);
    const novoFilme = {
      titulo: dadosFormulario.get("titulo"),
      diretor: dadosFormulario.get("diretor"),
      ano: parseInt(dadosFormulario.get("ano")),
      nota: parseFloat(dadosFormulario.get("nota")),
      genero: dadosFormulario.get("genero") // Guardamos para recarregar a lista certa
    };
  
    try {
      // 2 e 3. fetch POST + Content-Type + JSON.stringify
      const resposta = await fetch("/api/filmes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(novoFilme)
      });
  
      if (!resposta.ok) {
        throw new Error("Erro ao salvar o filme.");
      }
  
      // 4. recarregar: Limpa o formulário e atualiza a listagem na tela
      formulario.reset();
      await carregarFilmes(novoFilme.genero);
  
    } catch (erro) {
      console.error("Falha ao criar filme:", erro);
      alert("Não foi possível salvar o filme. Tente novamente.");
    }
  }
  
}

// ============================================================
// 🎯 TODO 10: fetch DELETE — deletar(id)
// ============================================================
async function deletar(id) {
  async function deletar(id) {
    // 1. confirm: Abre a caixa de diálogo nativa do navegador
    const confirmou = confirm("Tem certeza que deseja remover este filme?");
    
    // Se o usuário clicar em "Cancelar", interrompe a execução aqui
    if (!confirmou) return;
  
    try {
      // 2. fetch DELETE: Envia a requisição de remoção para o servidor
      const resposta = await fetch(`/api/filmes/${id}`, {
        method: "DELETE"
      });
  
      if (!resposta.ok) {
        throw new Error("Não foi possível deletar o filme no servidor.");
      }
  
      // 3. recarregar: Atualiza a lista chamando a função principal (ex: buscando o gênero atual)
      // Se não tiver o gênero salvo em escopo, você pode capturar o valor do input/select de busca atual
      const generoAtual = document.getElementById("select-genero")?.value || "";
      await carregarFilmes(generoAtual);
  
    } catch (erro) {
      console.error("Erro na remoção:", erro);
      alert("Ocorreu um erro ao tentar excluir o filme.");
    }
  }
  
}

// ============================================================
// 🎯 TODO 11: filtrar por gênero
// ============================================================
function filtrar() {
  const genero = document.getElementById("filtro-genero").value;
  carregarFilmes(genero);

    // 1. ler select: Captura o elemento e o valor selecionado pelo usuário
    const selectGenero = document.getElementById("select-genero");
    const generoSelecionado = selectGenero.value;
  
    // 2. chamar carregarFilmes(genero): Dispara a requisição com o filtro aplicado
    carregarFilmes(generoSelecionado);
  

}

// Carregar ao abrir
carregarFilmes();
