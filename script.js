let gastos = JSON.parse(localStorage.getItem("gastos")) || [];

function atualizarTela() {

  const lista = document.getElementById("lista");
  const totalElemento = document.getElementById("total");

  lista.innerHTML = "";

  let total = 0;

  gastos.forEach((gasto, index) => {

    total += gasto.valor;

    const li = document.createElement("li");
    li.classList.add("item");

    li.innerHTML = `
      <span>
        ${gasto.nome} - R$ ${gasto.valor}
      </span>

      <button class="remover" onclick="removerGasto(${index})">
        X
      </button>
    `;

    lista.appendChild(li);

  });

  totalElemento.innerText = `R$ ${total}`;

  localStorage.setItem("gastos", JSON.stringify(gastos));
}

function adicionarGasto() {

  const nome = document.getElementById("nome").value;

  const valor = Number(
    document.getElementById("valor").value
  );

  if(nome === "" || valor <= 0){
    alert("Preencha os campos corretamente");
    return;
  }

  gastos.push({
    nome,
    valor
  });

  document.getElementById("nome").value = "";
  document.getElementById("valor").value = "";

  atualizarTela();
}

function removerGasto(index){

  gastos.splice(index,1);

  atualizarTela();
}

atualizarTela();