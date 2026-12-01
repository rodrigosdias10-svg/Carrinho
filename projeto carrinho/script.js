// ==========================
// VARIÁVEIS GLOBAIS
// ==========================

// Referências aos elementos do DOM (serão atribuídas após o carregamento da página)
let productList;
let cartList;
let totalEl;

// Elementos do mini carrinho
let cartCount;
let miniList;
let miniTotal;

// Elementos do checkout
let btnFinalizar;
let mensagemCompra;

// Array que representa o estado atual do carrinho
let carrinho = [];


// ==========================
// DADOS DOS PRODUTOS
// ==========================

// Lista de produtos simulando um "banco de dados" local
const produtos = [
  { id: 1, nome: "Smartphone", preco: 1500, imagem: "imagens/Smartphone.png" },
  { id: 2, nome: "Camiseta", preco: 80, imagem: "imagens/Camisa.jpg" },
  { id: 3, nome: "Relógio", preco: 250, imagem: "imagens/Relogio.jpg" }
];


// ==========================
// RENDERIZAÇÃO DOS PRODUTOS
// ==========================

// Função responsável por exibir os produtos na tela
function renderizarProdutos() {

  // Limpa o container antes de renderizar novamente
  productList.innerHTML = "";

  // Percorre o array de produtos
  produtos.forEach(produto => {

    // Cria um elemento HTML para o card
    const card = document.createElement("div");
    card.classList.add("product-card");

    // Define o conteúdo do card
    card.innerHTML = `
      <img src="${produto.imagem}" alt="${produto.nome}">
      <h3>${produto.nome}</h3>
      <p>R$ ${produto.preco}</p>
      <button>Adicionar ao carrinho</button>
    `;

    // Adiciona evento ao botão
    card.querySelector("button").addEventListener("click", () => {
      adicionarAoCarrinho(produto.id);
    });

    // Insere o card no DOM
    productList.appendChild(card);
  });
}


// ==========================
// ADICIONAR PRODUTO AO CARRINHO
// ==========================

// Recebe o ID do produto e adiciona ao carrinho
function adicionarAoCarrinho(id) {

  // Busca o produto pelo ID
  const produto = produtos.find(p => p.id === id);

  // Adiciona ao array do carrinho
  carrinho.push(produto);

  // Limpa mensagem anterior, se houver
  mensagemCompra.textContent = "";

  // Atualiza sistema
  salvarCarrinho();
}


// ==========================
// RENDERIZAÇÃO DO CARRINHO PRINCIPAL
// ==========================

// Exibe os itens no carrinho principal
function renderizarCarrinho() {

  // Limpa lista antes de renderizar
  cartList.innerHTML = "";

  let total = 0;

  // Percorre itens do carrinho
  carrinho.forEach((item, index) => {

    // Soma o valor total
    total += item.preco;

    // Cria elemento da lista
    const li = document.createElement("li");

    li.innerHTML = `
      ${item.nome} - R$ ${item.preco}
      <button>Remover</button>
    `;

    // Evento para remover item
    li.querySelector("button").addEventListener("click", () => {
      carrinho.splice(index, 1);
      salvarCarrinho();
    });

    // Adiciona ao DOM
    cartList.appendChild(li);
  });

  // Atualiza total
  totalEl.textContent = `Total: R$ ${total}`;
}


// ==========================
// MINI CARRINHO
// ==========================

// Atualiza o mini carrinho (ícone no topo)
function atualizarMiniCarrinho() {

  // Atualiza contador de itens
  cartCount.textContent = carrinho.length;

  // Limpa lista
  miniList.innerHTML = "";

  let total = 0;

  // Percorre itens
  carrinho.forEach(item => {

    total += item.preco;

    // Cria item da lista
    const li = document.createElement("li");
    li.textContent = `${item.nome} - R$ ${item.preco}`;

    miniList.appendChild(li);
  });

  // Atualiza total
  miniTotal.textContent = `Total: R$ ${total}`;
}


// ==========================
// FINALIZAR COMPRA
// ==========================

// Simula finalização de compra
function finalizarCompra() {

  // Validação: carrinho vazio
  if (carrinho.length === 0) {
    mensagemCompra.textContent = "Seu carrinho está vazio!";
    mensagemCompra.style.color = "red";
    return;
  }

  // Mensagem de sucesso
  mensagemCompra.textContent = "Compra realizada com sucesso!";
  mensagemCompra.style.color = "green";

  // Limpa carrinho
  carrinho = [];

  salvarCarrinho();
}


// ==========================
// PERSISTÊNCIA (LOCALSTORAGE)
// ==========================

// Salva o carrinho no navegador e atualiza interface
function salvarCarrinho() {

  // Salva no localStorage
  localStorage.setItem("carrinho", JSON.stringify(carrinho));

  // Atualiza telas
  renderizarCarrinho();
  atualizarMiniCarrinho();
}


// ==========================
// INICIALIZAÇÃO DO SISTEMA
// ==========================

// Aguarda o carregamento completo do DOM
document.addEventListener("DOMContentLoaded", () => {

  // Captura elementos do DOM
  productList = document.getElementById("product-list");
  cartList = document.getElementById("cart-list");
  totalEl = document.getElementById("total");

  cartCount = document.getElementById("cart-count");
  miniList = document.getElementById("mini-cart-list");
  miniTotal = document.getElementById("mini-total");

  // Elementos do checkout
  btnFinalizar = document.getElementById("finalizar-compra");
  mensagemCompra = document.getElementById("mensagem-compra");

  // Recupera dados salvos
  carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

  // Renderização inicial
  renderizarProdutos();
  renderizarCarrinho();
  atualizarMiniCarrinho();

  // Evento do botão finalizar compra
  btnFinalizar.addEventListener("click", finalizarCompra);


  // ==========================
  // FORMULÁRIO DE CONTATO
  // ==========================
  const formulario = document.getElementById("formulario");
  const mensagem = document.getElementById("mensagem");

  formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();

    if (nome === "" || email === "") {
      mensagem.textContent = "Por favor, preencha todos os campos!";
      mensagem.style.color = "red";
      return;
    }

    mensagem.textContent = `Obrigado, ${nome}! Mensagem enviada com sucesso.`;
    mensagem.style.color = "green";
    formulario.reset();
  });


  // ==========================
  // LISTA DE TAREFAS
  // ==========================
  const inputTarefa = document.getElementById("nova-tarefa");
  const btnAdicionar = document.getElementById("adicionar");
  const listaTarefas = document.getElementById("lista-tarefas");

  btnAdicionar.addEventListener("click", () => {
    const texto = inputTarefa.value.trim();

    if (texto === "") return;

    const li = document.createElement("li");
    li.textContent = texto;

    const btnRemover = document.createElement("button");
    btnRemover.textContent = "Remover";
    btnRemover.addEventListener("click", () => {
      li.remove();
    });

    li.appendChild(btnRemover);
    listaTarefas.appendChild(li);

    inputTarefa.value = "";
  });
});