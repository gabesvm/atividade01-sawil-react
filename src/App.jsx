import "./App.css";

import ConversaoMoeda from "./funcoes/funcao1";
import LimiteOperacao from "./funcoes/Funcao2";
import ControleFinanceiro from "./funcoes/Funcao3";


function App() {
  return (
    <div className="container">
      <h2>Sawil Contabilidade - Atividade 01</h2>

      <div className="card">
        <ConversaoMoeda />
      </div>

      <div className="card">
        <LimiteOperacao />
      </div>

      <div className="card">
        <ControleFinanceiro />
      </div>
    </div>
  );
}

export default App;
