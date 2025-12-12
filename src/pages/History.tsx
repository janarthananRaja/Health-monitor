import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getWeightLog, getWaterIntake } from '../db';

const History: React.FC = () => {
  const weightLog = getWeightLog();
  const waterIntake = getWaterIntake();

  const weightData = Object.keys(weightLog).map(date => ({ date, weight: weightLog[date] }));
  const waterData = Object.keys(waterIntake).map(date => ({ date, glasses: waterIntake[date] }));

  return (
    <div style={{ padding: '40px', maxWidth: '900px', margin: 'auto' }}>
      <div className="card">
        <h1 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '40px' }}>History</h1>
      </div>

      <div className="card">
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Weight History</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={weightData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="date" stroke="#fff" />
            <YAxis stroke="#fff" />
            <Tooltip contentStyle={{ backgroundColor: '#333', border: '1px solid #555' }} />
            <Legend wrapperStyle={{ color: '#fff' }} />
            <Line type="monotone" dataKey="weight" stroke="#00aaff" activeDot={{ r: 8 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="card">
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Water Intake History</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={waterData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="date" stroke="#fff" />
            <YAxis stroke="#fff" />
            <Tooltip contentStyle={{ backgroundColor: '#333', border: '1px solid #555' }} />
            <Legend wrapperStyle={{ color: '#fff' }} />
            <Line type="monotone" dataKey="glasses" stroke="#00aaff" activeDot={{ r: 8 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default History;
