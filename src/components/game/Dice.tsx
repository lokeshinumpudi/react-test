interface DiceProps {
  value: number | null;
  onRoll: () => void;
  disabled?: boolean;
}

export const Dice = ({ value, onRoll, disabled = false }: DiceProps) => {
  const getDiceFace = (value: number | null) => {
    if (!value) return '?';
    
    const faces = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
    return faces[value - 1] || '?';
  };

  return (
    <button 
      className={`dice ${disabled ? 'disabled' : ''}`}
      onClick={onRoll}
      disabled={disabled}
      aria-label={`Roll dice${value ? ` - Current value: ${value}` : ''}`}
    >
      <span className="dice-face">
        {getDiceFace(value)}
      </span>
      {!value && <span className="dice-text">Roll</span>}
    </button>
  );
};