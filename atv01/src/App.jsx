import { useState } from 'react';

function App() {
  // estado da input
  const [n1, setN1] = useState(0);
  const [n2, setN2] = useState(0);
  const [resultado, setResultado] = useState(0);
  const [jaCalculei, setJaCalculei] = useState(false);

  function somar(e) {
    e.preventDefault();
    setResultado(n1 + n2);

    if (jaCalculei === false) {
      setJaCalculei(true);
    }
  }

  return (
    <main>
      <form onSubmit={somar}>
        <input type="number"  placeholder="Numero 1" onChange={(e) => setN1(e.target.valueAsNumber)}/>
        <input type="number"  placeholder="Numero 2" onChange={(e) => setN2(e.target.valueAsNumber)}/>
        <button type="submit">Somar</button>
      </form>

      <p>Resultado: {resultado}</p>
    </main>
  );
}

export default App;
