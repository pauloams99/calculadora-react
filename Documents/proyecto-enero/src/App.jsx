import { memo, useState } from "react";
import "./App.css";
import { create, all } from "mathjs";

const App = () => {
  const [memory, setMemory] = useState(""); //memoria del proceso
  const [input, setInput] = useState(""); //memoria del calculo

  const math = create(all, {
    number: "BigNumber",
    precision: 20,
  });

  const escribirNumero = (e) => {
    const valorPulsado = e.target.innerText;
    setMemory((prev) => (prev === "0" ? valorPulsado : prev + valorPulsado));
    console.log(setMemory);
  };

  const igualdad = (e) => {
    try {
      const calculo = math.evaluate(memory);
      setInput(calculo.toString());
    } catch (error) {
      setInput("Error");
      setMemory("");
      console.error("hubo un fallo en la formula:", error.message);
    }
  };

  const borrar = (e) => {
    setMemory("");
    setInput("");
  };

  return (
    <div>
      <div className="mb-5 text-start">
        <h2>Calculadora</h2>
        <h5>Práctica de React</h5>
      </div>

      <div>
        <h6 className="d-flex">{memory}</h6>
        <h5 className="d-flex"><strong>{input}</strong></h5>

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
          <button
            className="cuadro2 btn bg-body-tertiary border rounded-0"
            onClick={escribirNumero}
          >
            4
          </button>
          <button
            className="cuadro1 btn bg-body-tertiary border rounded-0"
            onClick={escribirNumero}
          >
            5
          </button>
          <button
            className="cuadro2 btn bg-body-tertiary border rounded-0"
            onClick={escribirNumero}
          >
            6
          </button>
          <button
            className="cuadro1 btn bg-dark-subtle border rounded-0"
            onClick={escribirNumero}
          >
            -
          </button>
        </div>
        <div className="d-flex">
          <button
            className="cuadro2 btn bg-body-tertiary border rounded-0"
            onClick={escribirNumero}
          >
            7
          </button>
          <button
            className="cuadro1 btn bg-body-tertiary border rounded-0"
            onClick={escribirNumero}
          >
            8
          </button>
          <button
            className="cuadro2 btn bg-body-tertiary border rounded-0"
            onClick={escribirNumero}
          >
            9
          </button>
          <button
            className="cuadro1 btn bg-dark-subtle border rounded-0"
            onClick={escribirNumero}
          >
            *
          </button>
        </div>

        <div className="d-flex">
          <button
            className="igual btn bg-success-subtle border rounded-0"
            onClick={igualdad}
          >
            =
          </button>
          <button
            className="cuadro1 btn bg-body-tertiary border rounded-0"
            onClick={escribirNumero}
          >
            0
          </button>
          <button
            className="cuadro2 btn bg-dark-subtle border rounded-0"
            onClick={escribirNumero}
          >
            /
          </button>
        </div>

        <div className="d-flex">
          <button
            className="clear btn bg-danger border rounded-0 text-center rounded-5 mt-1 text-white"
            onClick={borrar}
          >
            <strong>AC</strong>
          </button>
        </div>
      </div>
    </div>
  );
};
export default App;
