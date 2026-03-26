import Cartao from "./Cartao";
import Pagina from "./Pagina";
import Contador from "./Contador";
import Relogio from "./Relogio";

function App() {
  return (
    <div>
      <h1> For The Emperror </h1>
      <Pagina>
      <Cartao titulo="Maximus" descricao="5 estrelas" cargo="Comandante"/>
      <Cartao titulo="Marcus" descricao="4 estrelas" cargo="Tenente"/>
      <Cartao titulo="Emilio" descricao="3 estrelas" cargo="Soldado"/>
      <Cartao titulo="Jonas" descricao="2 estrelas" cargo="Sargento"/>
      </Pagina>
      <Contador/>
      <Relogio/>
    </div>
  );
}

export default App;
