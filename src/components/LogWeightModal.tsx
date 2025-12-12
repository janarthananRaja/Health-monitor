import React, { useState } from 'react';

interface LogWeightModalProps {
  onClose: () => void;
  onSave: (weight: number) => void;
}

const LogWeightModal: React.FC<LogWeightModalProps> = ({ onClose, onSave }) => {
  const [weight, setWeight] = useState(0);

  const handleSave = () => {
    onSave(weight);
    onClose();
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h2>Log Weight</h2>
        <input 
          type="number" 
          value={weight}
          onChange={(e) => setWeight(Number(e.target.value))}
          style={styles.input}
        />
        <div style={styles.buttons}>
          <button onClick={onClose} style={styles.button}>Cancel</button>
          <button onClick={handleSave} style={{...styles.button, ...styles.saveButton}}>Save</button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed' as 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    width: '300px',
  },
  input: {
    width: '100%',
    padding: '8px',
    marginBottom: '20px',
  },
  buttons: {
    display: 'flex',
    justifyContent: 'flex-end',
  },
  button: {
    padding: '10px 20px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    marginLeft: '10px',
  },
  saveButton: {
    backgroundColor: '#007bff',
    color: 'white',
  },
};

export default LogWeightModal;
