// Função para adicionar tarefa
function adicionarTarefa() {
    // 1. Pegar o que foi digitado no input
    const input = document.getElementById("campoTarefa");
    const valorTexto = input.value;

    // 2. Validação simples: não deixa adicionar se estiver vazio
    if (valorTexto === "") {
        alert("Digite algo primeiro!");
        return;
    }

    // 3. Selecionar a lista (UL) do HTML
    const listaUl = document.getElementById("lista");

    // 4. Criar um novo item de lista (LI) usando código
    const novaLi = document.createElement("li");
    
    // 5. Colocar o texto e um botão de remover dentro da LI
    novaLi.innerHTML = `
        ${valorTexto} 
        <button class="btn-delete" onclick="removerTarefa(this)">X</button>
    `;

    // 6. Adicionar esse novo item na nossa lista real
    listaUl.appendChild(novaLi);

    // 7. Limpar o campo para a próxima tarefa
    input.value = "";
}

// Função para remover a tarefa
function removerTarefa(botao) {
    // Pega o "pai" do botão (que é a linha LI) e remove
    const linha = botao.parentElement;
    linha.remove();
}
