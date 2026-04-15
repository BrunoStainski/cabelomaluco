let lista = [];

function adicionar() {
  const nome = document.getElementById("nome").value;
  const corte = document.getElementById("corte").value;

  if (!nome) {
    alert("Digite o nome");
    return;
  }

  const agendamento = {
    id: Date.now(),
    nome,
    corte
  };

  lista.push(agendamento);
  atualizar();
}

function atualizar() {
  const ul = document.getElementById("lista");
  ul.innerHTML = "";

  lista.forEach(item => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${item.nome} - ${item.corte}
      <button onclick="remover(${item.id})">X</button>
    `;

    ul.appendChild(li);
  });
}

function remover(id) {
  lista = lista.filter(item => item.id !== id);
  atualizar();
}