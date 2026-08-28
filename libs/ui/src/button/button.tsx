import './button.css';

export interface ButtonProps {
  /** The text label displayed on the button */
  label: string;
  /** Callback fired when the button is clicked */
  onClick: () => void;
  /** Whether the button is disabled */
  disabled?: boolean;
}

/**
 * Button component - A reusable clickable button.
 *
 * @example
 * <Button label="Add to Cart" onClick={handleClick} />
 */
export function Button({ label, onClick, disabled = false }: ButtonProps) {
  return (
    <button
      className="button"
      onClick={onClick}
      disabled={disabled}
      type="button"
    >
      {label}
    </button>
  );
}
