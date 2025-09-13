import styles from "./styles.module.css";

interface InputComponentProps {
  inputLabel: string;
  inputType?: string;
  handleChangeValue: (value: string) => void;
  inputValue: string;
}

export default function InputComponent({
  inputLabel,
  inputType = "text",
  handleChangeValue,
  inputValue,
}: InputComponentProps) {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    const onlyNumbers = rawValue.replace(/[^0-9]/g, "");
    handleChangeValue(onlyNumbers);
  };
  return (
    <div className={styles.inputContainer}>
      <label htmlFor="input-component">{inputLabel}</label>
      <input
        onChange={handleInputChange}
        value={inputValue}
        id="input-component"
        type={inputType}
      />
    </div>
  );
}
