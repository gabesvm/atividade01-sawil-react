import React, { useState } from "react";

function ConversaoMoeda() {
  const [valorReais, setValorReais] = useState("");
  const [taxaCambio, setTaxaCambio] = useState("");
  const [resultado, setResultado] = useState("");

  const calcularConversao = (e) => {
    e.preventDefault();
    const valorConvertido = parseFloat(valorReais) * parseFloat(taxaCambio);

    setResultado(
      `O valor convertido é ${valorConvertido.toFixed(2)} moedas estrangeiras.`,
    );
  };

  return (
    <div>
      <h3>Conversão de Moeda</h3>

      <form onSubmit={calcularConversao}>
        <label>
          Valor em Reais:
          <input
            type="number"
            step="0.01"
            value={valorReais}
            onChange={(e) => setValorReais(e.target.value)}
          />
        </label>

        <br />

        <label>
          Taxa de Câmbio:
          <input
            type="number"
            step="0.01"
            value={taxaCambio}
            onChange={(e) => setTaxaCambio(e.target.value)}
          />
        </label>

        <br />

        <button type="submit">Converter</button>
      </form>

      {resultado && <p>{resultado}</p>}
    </div>
  );
}

export default ConversaoMoeda;
