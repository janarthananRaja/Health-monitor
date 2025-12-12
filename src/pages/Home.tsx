import React, { useEffect, useState } from 'react';
import { getUser, getWaterIntake, saveWaterIntake, getWeightLog, saveWeight, getChecklist } from '../db';
import ProgressRing from '../components/ProgressRing';
import LogWeightModal from '../components/LogWeightModal';
import Checklist from '../components/Checklist';
import { FaWalking, FaTint, FaClipboardList } from 'react-icons/fa';
import { useStepCounter } from '../hooks/useStepCounter';

const Home: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [waterIntake, setWaterIntake] = useState(0);
  const [showLogWeightModal, setShowLogWeightModal] = useState(false);
  const [latestWeight, setLatestWeight] = useState<number | null>(null);
  const [weightLossProgress, setWeightLossProgress] = useState(0);
  const [checklistCompletion, setChecklistCompletion] = useState(0);
  const { steps, isCounting, setIsCounting } = useStepCounter();

  useEffect(() => {
    const currentUser = getUser();
    setUser(currentUser);

    const today = new Date().toISOString().slice(0, 10);
    const intake = getWaterIntake()[today] || 0;
    setWaterIntake(intake);

    const weightLog = getWeightLog();
    const dates = Object.keys(weightLog);
    if (dates.length > 0) {
        const latestDate = dates.sort().reverse()[0];
        const latestWeight = weightLog[latestDate];
        setLatestWeight(latestWeight);

        if(currentUser.startWeight && currentUser.targetWeight && latestWeight) {
            const progress = ((currentUser.startWeight - latestWeight) / (currentUser.startWeight - currentUser.targetWeight)) * 100;
            setWeightLossProgress(Math.max(0, Math.min(100, progress)));
        }
    }

    const checklist = getChecklist()[today] || [];
    const completedTasks = checklist.filter((task: any) => task.completed).length;
    const totalTasks = checklist.length > 0 ? checklist.length : 3; // Default to 3 tasks if not initialized
    setChecklistCompletion(Math.round((completedTasks / totalTasks) * 100));


  }, []);

  const handleAddWater = () => {
    const today = new Date().toISOString().slice(0, 10);
    const newIntake = waterIntake + 1;
    setWaterIntake(newIntake);
    saveWaterIntake(today, newIntake);
  };

  const handleLogWeight = (weight: number) => {
    const today = new Date().toISOString().slice(0, 10);
    saveWeight(today, weight);
    setLatestWeight(weight);

    if(user.startWeight && user.targetWeight) {
        const progress = ((user.startWeight - weight) / (user.startWeight - user.targetWeight)) * 100;
        setWeightLossProgress(Math.max(0, Math.min(100, progress)));
    }
  }

  const handleExportData = () => {
    const data = {
      user: getUser(),
      waterIntake: getWaterIntake(),
      weightLog: getWeightLog(),
      checklist: getChecklist(),
    };

    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'health-tracker-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  const Card = ({ children }: { children: React.ReactNode }) => <div className="card">{children}</div>;

  const IconWrapper = ({ children }: { children: React.ReactNode }) => <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{children}</div>

  const today = new Date().toISOString().slice(0, 10);

  return (
    <div style={{ padding: '40px', maxWidth: '900px', margin: 'auto' }}>
        {showLogWeightModal && <LogWeightModal onClose={() => setShowLogWeightModal(false)} onSave={handleLogWeight} />}
      <Card>
        <h1 style={{textAlign: 'center', fontSize: '2.5rem'}}>Welcome, {user.name}</h1>
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
        <Card>
          <IconWrapper><FaWalking /></IconWrapper>
          <h3>Steps</h3>
          <p style={{fontSize: '1.5rem', fontWeight: 600}}>{steps} / {user.stepGoal}</p>
          {!isCounting ? (
            <button onClick={() => setIsCounting(true)}>Start Tracking</button>
          ) : (
            <button onClick={() => setIsCounting(false)}>Stop Tracking</button>
          )}
        </Card>
        <Card>
            <IconWrapper><FaTint /></IconWrapper>
            <h3>Water</h3>
            <p style={{fontSize: '1.5rem', fontWeight: 600}}>{waterIntake} glasses</p>
            <button onClick={handleAddWater}>+1 Glass</button>
        </Card>
        <Card>
            <IconWrapper><FaClipboardList /></IconWrapper>
            <h3>Checklist</h3>
            <p style={{fontSize: '1.5rem', fontWeight: 600}}>{checklistCompletion}% complete</p>
            <Checklist date={today} />
        </Card>
      </div>

      <Card>
        <h2 style={{textAlign: 'center'}}>Weight Loss Progress</h2>
        <ProgressRing radius={120} stroke={15} progress={Math.round(weightLossProgress)} />
        {latestWeight && <p style={{textAlign: 'center', fontSize: '1.2rem', marginTop: '20px'}}>Latest Weight: {latestWeight} kg</p>}
      </Card>

      <Card>
        <h2 style={{textAlign: 'center'}}>Quick Actions</h2>
        <div style={{display: 'flex', justifyContent: 'center', gap: '20px'}}>
            <button onClick={() => setShowLogWeightModal(true)}>Log Weight</button>
            <button onClick={handleExportData}>Export Data</button>
        </div>
      </Card>
    </div>
  );
};

export default Home;
