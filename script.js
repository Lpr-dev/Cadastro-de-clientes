const url = "https://crudcrud.com/api/11816ed756214c4bb6917bffc6ba0c6b/Listausuario";

// Espera o DOM carregar
document.addEventListener("DOMContentLoaded", () => {

  // Seleciona o formulário
  const form = document.querySelector("form");

  // Quando o formulário for enviado
  form.addEventListener("submit", async (event) => {
    event.preventDefault(); // Evita o reload da página

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();

    // Validação
    if (!nome || !email) {
      alert("Preencha nome e e-mail!");
      return;
    }

    // Envia o novo usuário para o CrudCrud
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, email })
    });

    // Limpa os campos
    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";

    // Atualiza a lista
    listarUsuarios();
  });

  // Chama a função para listar ao iniciar
  listarUsuarios();
});

// Função para listar usuários já cadastrados
async function listarUsuarios() {
  const res = await fetch(url);
  const usuarios = await res.json();

  // Remove listas antigas, se existirem
  let lista = document.getElementById("listaUsuarios");
  if (!lista) {
    lista = document.createElement("div");
    lista.id = "listaUsuarios";
    document.querySelector("main").appendChild(lista);
  }

  lista.innerHTML = "";

  usuarios.forEach(u => {
    const div = document.createElement("div");
    div.className = "user-card";
    div.innerHTML = `
      <p><strong>Nome:</strong> ${u.nome}</p>
      <p><strong>Email:</strong> ${u.email}</p>
      <button onclick="editarUsuario('${u._id}', '${u.nome}', '${u.email}')">✏️ Editar</button>
      <button onclick="deletarUsuario('${u._id}')">🗑️ Deletar</button>
    `;
    lista.appendChild(div);
  });
}

// Deletar usuário
async function deletarUsuario(id) {
  if (!confirm("Deseja deletar este usuário?")) return;
  await fetch(`${url}/${id}`, { method: "DELETE" });
  listarUsuarios();
}

// Editar usuário
async function editarUsuario(id, nomeAtual, emailAtual) {
  const nome = prompt("Novo nome:", nomeAtual);
  const email = prompt("Novo e-mail:", emailAtual);

  if (!nome || !email) {
    alert("Campos não podem estar vazios!");
    return;
  }

  await fetch(`${url}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, email })
  });

  listarUsuarios();
}
