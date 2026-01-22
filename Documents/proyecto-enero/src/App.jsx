import { useState } from "react";
import "./App.css";
//instalar mathjs para usar metodo evaluate

const App = () => {
const [memory, getMemory] = useState(""); //memoria del proceso
const [input, getInput] = useState('0'); //memoria del calculo




  return (
    <div>
      <div className="mb-5">
        <h2>Calculadora</h2>
        <h5>Practica de React</h5>
      </div>
      <div>
        <h6 className="d-flex">Proceso</h6>
        <h5 className="d-flex">Resultado</h5>
        <div className="d-flex ">
          <div className="cuadro1 btn bg-body-tertiary border rounded-0">1</div>
          <div className="cuadro2 btn bg-body-tertiary border rounded-0">2</div>
          <div className="cuadro1 btn bg-body-tertiary border rounded-0">3</div>
          <div className="cuadro2 btn bg-dark-subtle border rounded-0">+</div>
        </div>
        <div className="d-flex">
          <div className="cuadro2 btn bg-body-tertiary border rounded-0">4</div>
          <div className="cuadro1 btn bg-body-tertiary border rounded-0">5</div>
          <div className="cuadro2 btn bg-body-tertiary border rounded-0">6</div>
          <div className="cuadro1 btn bg-dark-subtle border rounded-0">-</div>
        </div>
        <div className="d-flex">
          <div className="cuadro1 btn bg-body-tertiary border rounded-0">7</div>
          <div className="cuadro2 btn bg-body-tertiary border rounded-0">8</div>
          <div className="cuadro1 btn bg-body-tertiary border rounded-0">9</div>
          <div className="cuadro2 btn bg-dark-subtle border rounded-0">*</div>
        </div>
        <div className="d-flex">

          <div className="igual btn bg-info-subtle border rounded-0">=</div>
          <div className="cuadro2 btn bg-body-tertiary border rounded-0">0</div>
          <div className="cuadro1 btn bg-dark-subtle border rounded-0">/</div>
        </div>
      </div>
    </div>
  );
};
export default App;
