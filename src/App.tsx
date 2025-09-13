import { useState } from "react";
import InputComponent from "./components/InputComponent/InputComponent";
import ButtonComponent from "./components/ButtonComponent/ButtonComponent";
import styles from "./App.module.css";
import Table from "./components/Table/Table";

const imcTable = [
  { min: 0, max: 18.4, classificacao: "Abaixo do peso" },
  { min: 18.4, max: 24.9, classificacao: "Peso normal" },
  { min: 24.9, max: 29.9, classificacao: "Sobrepeso" },
  { min: 29.9, max: Infinity, classificacao: "Obesidade" },
];

interface ImcTableInterface {
  min: number;
  max: number;
  classificacao: string;
}

export default function App() {
  const [heightValue, setHeightValue] = useState("");
  const [weightValue, setWeightValue] = useState("");
  const [imcLevel, setImcLevel] = useState<ImcTableInterface | undefined>(
    undefined
  );

  const classifyImc = (imcValue: number) => {
    const imc = imcTable.find((item) => {
      return imcValue >= item.min && imcValue <= item.max;
    });

    setImcLevel(imc);
  };

  const calculateImc = () => {
    const heightFormatted = Number(heightValue) / 100;
    const imcResult = Number(weightValue) / heightFormatted ** 2;

    return +imcResult.toFixed(2);
  };

  const handleImcValue = () => {
    classifyImc(calculateImc());
  };

  return (
    <div className={styles.mainContainer}>
      <div className={styles.containerForm}>
        <h1>Seu Imc é: {imcLevel && <span>{imcLevel.classificacao}</span>}</h1>
        <div className={styles.inputsContainer}>
          <InputComponent
            inputValue={heightValue}
            inputLabel="Insira a sua altura em centímetros:"
            handleChangeValue={setHeightValue}
          />
          <InputComponent
            inputValue={weightValue}
            inputLabel="Insira o seu peso em kilos:"
            handleChangeValue={setWeightValue}
          />
        </div>
        <ButtonComponent
          disabled={!heightValue.length || !weightValue.length}
          buttonLabel="Calcular"
          handleClickFunction={handleImcValue}
        />
      </div>

      <div className={styles.tableContainer}>
        <Table itemSelected={imcLevel} imcData={imcTable} />
      </div>
    </div>
  );
}
