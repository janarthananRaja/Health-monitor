
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveUser } from '../db';

const Onboarding: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: 'Jana',
    age: 25,
    startWeight: 0,
    targetWeight: 0,
    targetDays: 0,
    stepGoal: 7000,
    monitoringStyle: 'Flexible',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveUser(formData);
    navigate('/');
  };

  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: 'auto' }}>
        <div className="card">
      <h1 style={{textAlign: 'center', marginBottom: '40px'}}>Create Your Profile</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
                <label>Name:</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} />
            </div>
            <div>
                <label>Age:</label>
                <input type="number" name="age" value={formData.age} onChange={handleChange} />
            </div>
            <div>
                <label>Starting Weight (kg):</label>
                <input type="number" name="startWeight" value={formData.startWeight} onChange={handleChange} />
            </div>
            <div>
                <label>Target Weight (kg):</label>
                <input type="number" name="targetWeight" value={formData.targetWeight} onChange={handleChange} />
            </div>
            <div>
                <label>Target Days:</label>
                <input type="number" name="targetDays" value={formData.targetDays} onChange={handleChange} />
            </div>
            <div>
                <label>Daily Step Target:</label>
                <input type="number" name="stepGoal" value={formData.stepGoal} onChange={handleChange} />
            </div>
            <div style={{gridColumn: 'span 2'}}>
                <label>Monitoring Style:</label>
                <select name="monitoringStyle" value={formData.monitoringStyle} onChange={handleChange}>
                    <option value="Strict">Strict</option>
                    <option value="Flexible">Flexible</option>
                    <option value="Insane">Insane (PSMF)</option>
                </select>
            </div>
        </div>
        <div style={{textAlign: 'center', marginTop: '40px'}}>
            <button type="submit">Let's Go!</button>
        </div>
      </form>
      </div>
    </div>
  );
};

export default Onboarding;
