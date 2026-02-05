import React, { useState } from "react";

function ControleFinanceiro() {
  const [entradas, setEntradas] = useState("");
  const [saidas, setSaidas] = useState("");
  const [resultado, setResultado] = useState("");

  const calcularSaldo = (e) => {
    e.preventDefault();

    const totalEntradas = parseFloat(entradas);
    const totalSaidas = parseFloat(saidas);
    const saldo = totalEntradas - totalSaidas;

    setResultado(
      saldo >= 0
        ? `Saldo positivo: R$ ${saldo.toFixed(2)}`
        : `Saldo negativo: R$ ${saldo.toFixed(2)}`,
    );
  };

  return (
    <div>
      <h3>Controle Financeiro da Empresa</h3>

      <form onSubmit={calcularSaldo}>
        <label>
          Total de Entradas:
          <input
            type="number"
            step="0.01"
            value={entradas}
            onChange={(e) => setEntradas(e.target.value)}
          />
        </label>

        <br />

        <label>
          Total de Saídas:
          <input
            type="number"
            step="0.01"
            value={saidas}
            onChange={(e) => setSaidas(e.target.value)}
          />
        </label>

        <br />

        <button type="submit">Calcular Saldo</button>
      </form>

      {resultado && <p>{resultado}</p>}
    </div>
  );
}

export default ControleFinanceiro;
