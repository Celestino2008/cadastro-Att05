function validarFormulario() {
  let nome = document.getElementById("nome").value.trim();
  let email = document.getElementById("email").value.trim();
  let senha = document.getElementById("senha").value.trim();
  let telefone = document.getElementById("telefone").value.trim();
  let idade = document.getElementById("idade").value.trim();

  if (nome === "" || email === "" || senha === "" || telefone === "" || idade === "") {
    alert("Por favor, preencha todos os campos!");
    return false;
  }

  // Validação de telefone (formato brasileiro, 10 ou 11 dígitos)
  let telefoneRegex = /^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/;
  if (!telefoneRegex.test(telefone)) {
    alert("Por favor, insira um telefone válido (ex: (11) 91234-5678).");
    return false;
  }

  // Validação de email
  let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Por favor, insira um e-mail válido.");
    return false;
  }

  return true;
}

function limparFormulario() {
  document.getElementById("formCadastro").reset();
}

function enviarFormulario() {
  if (validarFormulario()) {
    alert("Formulário enviado com sucesso! (simulação)");
    document.getElementById("formCadastro").reset();
  }
}
const butao = document.getElementById("butao");
const corpo = document.body;

// Atualiza o texto do botão
function atualizarTextoBotao() {
  if (corpo.classList.contains("dark")) {
    butao.textContent = "Modo Claro";
  } else {
    butao.textContent = "Modo Escuro";
  }
}

// Salva o modo no localStorage
function salvarModo() {
  const modo = corpo.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("modo", modo);
}

// Carrega o modo do localStorage
function carregarModo() {
  const modo = localStorage.getItem("modo");
  if (modo === "dark") {
    corpo.classList.add("dark");
  } else {
    corpo.classList.add("light");
  }
  atualizarTextoBotao();
}

// Alterna tema ao clicar no botão
butao.addEventListener("click", () => {
  corpo.classList.toggle("dark");
  corpo.classList.toggle("light");
  atualizarTextoBotao();
  salvarModo();
});

// Inicializa ao carregar página
carregarModo();
