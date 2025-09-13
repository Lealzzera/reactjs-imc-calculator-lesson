import styles from "./styles.module.css";

interface ButtonComponentProps {
  buttonLabel: string;
  handleClickFunction: () => void;
  disabled: boolean;
}

export default function ButtonComponent({
  buttonLabel,
  handleClickFunction,
  disabled,
}: ButtonComponentProps) {
  return (
    <div className={styles.buttonContainer}>
      <button disabled={disabled} onClick={handleClickFunction}>
        {buttonLabel}
      </button>
    </div>
  );
}
