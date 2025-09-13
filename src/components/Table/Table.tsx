import styles from "./styles.module.css";

interface ImcData {
  max: number;
  min: number;
  classificacao: string;
}

interface TableProps {
  imcData: ImcData[];
  itemSelected?: ImcData;
}

export default function Table({ imcData, itemSelected }: TableProps) {
  return (
    <table className={styles.tableContainer}>
      <thead>
        <tr>
          <th>IMC mínimo</th>
          <th>IMC máximo</th>
          <th>Classificação</th>
        </tr>
      </thead>
      <tbody>
        {imcData.map((item, index) => (
          <tr
            className={
              imcData[index].classificacao === itemSelected?.classificacao
                ? styles.selected
                : ""
            }
            key={index}
          >
            <td>{item.min}</td>
            <td>{item.max === Infinity ? "Infinito" : item.max}</td>
            <td>{item.classificacao}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
