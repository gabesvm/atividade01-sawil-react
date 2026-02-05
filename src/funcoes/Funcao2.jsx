import React, { useState } from "react";

function LimiteOperacao() {
  const [transacoes, setTransacoes] = useState("");
  const [limite, setLimite] = useState("");
  const [resultado, setResultado] = useState("");

  const verificarLimiteOperacao = (e) => {
    e.preventDefault();

    const transacoesArray = transacoes.split(",").map(Number);
    const totalTransacoes = transacoesArray.reduce(
      (acc, curr) => acc + curr,
      0,
    );

    const podeOperar = totalTransacoes < parseFloat(limite);

    setResultado(
      podeOperar
        ? "Limite não atingido, pode operar."
        : "Limite diário atingido.",
    );
  };

  return (
    <div>
      <h3>Verificação de Limite de Operação</h3>

      <form onSubmit={verificarLimiteOperacao}>
        <label>
          Transações do Dia (separadas por vírgula):
          <input
            type="text"
            placeholder="Ex: 100,200,50"
            value={transacoes}
            onChange={(e) => setTransacoes(e.target.value)}
          />
        </label>

        <br />

        <label>
          Limite Diário:
          <input
            type="number"
            step="0.01"
            value={limite}
            onChange={(e) => setLimite(e.target.value)}
          />
        </label>

        <br />

        <button type="submit">Verificar</button>
      </form>

      {resultado && <p>{resultado}</p>}
    </div>
  );
}

export default LimiteOperacao;
