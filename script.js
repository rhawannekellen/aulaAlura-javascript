import { criarItemDaLista } from "./scripts/criarItemDaLista.js";
import verificarListaVazia from "./scripts/verificarListaVazia.js";
const inputItem = document.getElementById("input-item");
const listaDeCompras = document.getElementById("lista-de-compras");

const botaoAdicionar = document.getElementById("adicionar-item");


botaoAdicionar.addEventListener("click", (evento) => {
    const itemDaLista = criarItemDaLista(evento);

    // Adiciona o <li> à lista
    listaDeCompras.appendChild(itemDaLista);
    verificarListaVazia(listaDeCompras);
});
verificarListaVazia(listaDeCompras);