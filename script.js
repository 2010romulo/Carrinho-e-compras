// Array responsável por armazenar os produtos adicionados ao carrinho
let carrinho = [];

// Função para adicionar um produto ao carrinho
function adicionarProduto(nome, preco, imagem) {

    // Cria um objeto produto
    const produto = {
        nome: nome,
        preco: preco,
        imagem: imagem
    };

    // Adiciona o produto no array carrinho usando push()
    carrinho.push(produto);

    // Atualiza a exibição do carrinho na tela
    atualizarCarrinho();
}

// Função para remover produto do carrinho
function removerProduto(index) {

    // Remove um item do array usando splice()
    carrinho.splice(index, 1);

    // Atualiza a tela após remover
    atualizarCarrinho();
}

// Função para atualizar a lista do carrinho
function atualizarCarrinho() {

    const listaCarrinho = document.getElementById("listaCarrinho");
    const totalElemento = document.getElementById("total");

    // Limpa o conteúdo anterior do carrinho
    listaCarrinho.innerHTML = "";

    // Percorre o array carrinho usando forEach()
    carrinho.forEach(function(produto, index) {

        // Cria uma div para cada item do carrinho
        const item = document.createElement("div");
        item.classList.add("item-carrinho");

        // Insere imagem, nome, preço e botão remover
        item.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}">
            <div>
                <h3>${produto.nome}</h3>
                <p>R$ ${produto.preco.toFixed(2).replace(".", ",")}</p>
                <button onclick="removerProduto(${index})">Remover</button>
            </div>
        `;

        // Adiciona o item criado dentro da lista do carrinho
        listaCarrinho.appendChild(item);
    });

    // Calcula o total usando reduce()
    const total = carrinho.reduce(function(soma, produto) {
        return soma + produto.preco;
    }, 0);

    // Exibe o total atualizado na tela
    totalElemento.innerText = total.toFixed(2).replace(".", ",");
}