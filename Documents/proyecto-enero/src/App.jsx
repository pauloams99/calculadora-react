import { useState } from "react";
import "./App.css";
import { evaluate } from "mathjs";

const App = () => {
  const [memory, setMemory] = useState(""); //memoria del proceso
  const [input, setInput] = useState("0"); //memoria del calculo

  const escribirNumero = (e) => {
    const valorPulsado = e.target.innerText;
    setMemory((prev) => (prev === "0" ? valorPulsado : prev + valorPulsado));
    console.log(setMemory);
  };
  return (
    <div>
      <div className="mb-5">
        <h2>Calculadora</h2>
        <h5>Practica de React</h5>
      </div>

      <div>
        <h6 className="d-flex">{memory}</h6>
        <h5 className="d-flex">{input}</h5>

        <div className="d-flex ">
          <button
            className="cuadro1 btn bg-body-tertiary border rounded-0"
            onClick={escribirNumero}
          >
            1
          </button>

          <button
            className="cuadro2 btn bg-body-tertiary border rounded-0"
            onClick={escribirNumero}
          >
            2
          </button>
          <button
            className="cuadro1 btn bg-body-tertiary border rounded-0"
            onClick={escribirNumero}
          >
            3
          </button>
          <button
            className="cuadro2 btn bg-dark-subtle border rounded-0"
            onClick={escribirNumero}
          >
            +
          </button>
        </div>
        <div className="d-flex">
          <div
            className="cuadro2 btn bg-body-tertiary border rounded-0"
            onClick={escribirNumero}
          >
            4
          </div>
          <div
            className="cuadro1 btn bg-body-tertiary border rounded-0"
            onClick={escribirNumero}
          >
            5
          </div>
          <div
            className="cuadro2 btn bg-body-tertiary border rounded-0"
            onClick={escribirNumero}
          >
            6
          </div>
          <div
            className="cuadro1 btn bg-dark-subtle border rounded-0"
            onClick={escribirNumero}
          >
            -
          </div>
        </div>
        <div className="d-flex">
          <div
            className="cuadro1 btn bg-body-tertiary border rounded-0"
            onClick={escribirNumero}
          >
            7
          </div>
          <div
            className="cuadro2 btn bg-body-tertiary border rounded-0"
            onClick={escribirNumero}
          >
            8
          </div>
          <div
            className="cuadro1 btn bg-body-tertiary border rounded-0"
            onClick={escribirNumero}
          >
            9
          </div>
          <div
            className="cuadro2 btn bg-dark-subtle border rounded-0"
            onClick={escribirNumero}
          >
            *
          </div>
        </div>
        <div className="d-flex">
          <div
            className="igual btn bg-info-subtle border rounded-0"
            onClick={escribirNumero}
          >
            =
          </div>
          <div
            className="cuadro2 btn bg-body-tertiary border rounded-0"
            onClick={escribirNumero}
          >
            0
          </div>
          <div
            className="cuadro1 btn bg-dark-subtle border rounded-0"
            onClick={escribirNumero}
          >
            /
          </div>
        </div>
      </div>
    </div>
  );
};
export default App;
