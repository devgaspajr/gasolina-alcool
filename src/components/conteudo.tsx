import { useState } from "react";
import "./main.css";

export function Main() {
  const [PrecoGasolina, setPrecoGasolina] = useState<string>("");
  const [PrecoAlcool, setPrecoAlcool] = useState<string>("");
  const [Resultado, setResultado] = useState<string>("");

  function Calcular() {
    const gasolina = Number(PrecoGasolina.replace(",", ".")); //usei gpt
    const alcool = Number(PrecoAlcool.replace(",", ".")); //usei gpt
    if (gasolina > 0 && alcool > 0) {
      let resultado = gasolina / alcool;
      console.log(resultado);
      if (resultado < 0.7) {
        setResultado(`No momento vale mais a pena: Alcool`);
      } else if (resultado >= 0.7) {
        setResultado(`No momento vale mais a pena: Gasolina`);
      }
    } else {
      setResultado("Valor não digitado");
    }
  }

  return (
    <main>
      <p>
        Preço <strong>Gasolina</strong> (por litro):
      </p>
      <input
        type="text"
        placeholder="Coloque o valor aqui!"
        value={PrecoGasolina}
        onChange={(e) => setPrecoGasolina(e.target.value)}
      />
      <p>
        Preço <strong>Alcool</strong> (por litro):
      </p>
      <input
        type="text"
        placeholder="Coloque o valor aqui!"
        value={PrecoAlcool}
        onChange={(e) => setPrecoAlcool(e.target.value)}
      />
      <button onClick={Calcular}>Calcular</button>

      <div>
        <p>{Resultado} </p>
      </div>
    </main>
  );
}
