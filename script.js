// ===== Dados dos projetos (edite com os seus!) =====
const projetos = [
  { titulo: "Portfólio Pessoal", descricao: "Este site, feito com HTML, CSS e JavaScript.", categoria: "web", link: "#" },
  { titulo: "Calculadora de Média", descricao: "Calcula a média de notas e informa se foi aprovada.", categoria: "logica", link: "#" },
  { titulo: "Lista de Tarefas", descricao: "Adicione e remova tarefas manipulando o DOM.", categoria: "web", link: "#" }
];

// ===== 1. Renderizar projetos na tela (manipulação do DOM) =====
const listaProjetos = document.getElementById("lista-projetos");

function mostrarProjetos(filtro) {
  listaProjetos.innerHTML = "";
  const filtrados = projetos.filter(p => filtro === "todos" || p.categoria === filtro);

  filtrados.forEach(p => {
    const cartao = document.createElement("article");
    cartao.className = "cartao";
    cartao.innerHTML = `
      <h3>${p.titulo}</h3>
      <p>${p.descricao}</p>
      <p><a href="${p.link}">Ver projeto</a></p>`;
    listaProjetos.appendChild(cartao);
  });
}

// ===== 2. Filtros de projetos (eventos) =====
document.querySelectorAll(".filtro").forEach(botao => {
  botao.addEventListener("click", () => {
    document.querySelector(".filtro.ativo").classList.remove("ativo");
    botao.classList.add("ativo");
    mostrarProjetos(botao.dataset.filtro);
  });
});
mostrarProjetos("todos");

// ===== 3. Menu mobile =====
const btnMenu = document.getElementById("btn-menu");
const listaMenu = document.getElementById("lista-menu");

btnMenu.addEventListener("click", () => {
  const aberto = listaMenu.classList.toggle("aberto");
  btnMenu.setAttribute("aria-expanded", aberto);
});
listaMenu.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => listaMenu.classList.remove("aberto"))
);

// ===== 4. Tema claro/escuro (salvo no navegador) =====
const btnTema = document.getElementById("btn-tema");

function aplicarTema(escuro) {
  document.body.classList.toggle("escuro", escuro);
  btnTema.textContent = escuro ? "☀️" : "🌙";
}
aplicarTema(localStorage.getItem("tema") === "escuro");

btnTema.addEventListener("click", () => {
  const escuro = !document.body.classList.contains("escuro");
  aplicarTema(escuro);
  localStorage.setItem("tema", escuro ? "escuro" : "claro");
});

// ===== 5. Contador de caracteres =====
const campoMensagem = document.getElementById("mensagem");
const contador = document.getElementById("contador");

campoMensagem.addEventListener("input", () => {
  contador.textContent = `${campoMensagem.value.length}/300`;
});

// ===== 6. Validação do formulário =====
const form = document.getElementById("form-contato");
const retorno = document.getElementById("retorno");

function validarCampo(campo, mensagemErro, regra) {
  const erro = document.getElementById(`erro-${campo.id}`);
  const valido = regra(campo.value.trim());
  campo.classList.toggle("invalido", !valido);
  erro.textContent = valido ? "" : mensagemErro;
  return valido;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nomeOk = validarCampo(form.nome, "Digite seu nome (mín. 3 letras).", v => v.length >= 3);
  const emailOk = validarCampo(form.email, "Digite um e-mail válido.", v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
  const msgOk = validarCampo(form.mensagem, "A mensagem precisa ter ao menos 10 caracteres.", v => v.length >= 10);

  if (nomeOk && emailOk && msgOk) {
    retorno.textContent = `Obrigada, ${form.nome.value.trim()}! Mensagem enviada com sucesso.`;
    form.reset();
    contador.textContent = "0/300";
  } else {
    retorno.textContent = "";
  }
});

// ===== 7. Ano automático no rodapé =====
document.getElementById("ano").textContent = new Date().getFullYear();
