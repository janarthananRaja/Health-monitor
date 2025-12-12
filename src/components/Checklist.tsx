import React, { useState, useEffect } from 'react';
import { getChecklist, saveChecklist } from '../db';

interface ChecklistProps {
  date: string;
}

const defaultTasks = [
  { text: '30-minute workout', completed: false },
  { text: 'Eat 5 servings of fruits', completed: false },
  { text: 'Read for 15 minutes', completed: false },
];

const Checklist: React.FC<ChecklistProps> = ({ date }) => {
  const [tasks, setTasks] = useState(defaultTasks);

  useEffect(() => {
    const checklistData = getChecklist()[date];
    if (checklistData) {
      setTasks(checklistData);
    }
  }, [date]);

  const handleToggle = (index: number) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
    saveChecklist(date, newTasks);
  };

  return (
    <div>
      {tasks.map((task, index) => (
        <div key={index} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
          <input 
            type="checkbox" 
            checked={task.completed} 
            onChange={() => handleToggle(index)} 
            style={{ marginRight: '10px' }}
          />
          <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
            {task.text}
          </span>
        </div>
      ))}
    </div>
  );
};

export default Checklist;
