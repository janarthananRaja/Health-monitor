export const saveUser = (user: any) => {
  localStorage.setItem('user', JSON.stringify(user));
};

export const getUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const saveWaterIntake = (date: string, count: number) => {
    const waterIntake = getWaterIntake();
    waterIntake[date] = count;
    localStorage.setItem('waterIntake', JSON.stringify(waterIntake));
}

export const getWaterIntake = () => {
    const waterIntake = localStorage.getItem('waterIntake');
    return waterIntake ? JSON.parse(waterIntake) : {};
}

export const saveWeight = (date: string, weight: number) => {
    const weightLog = getWeightLog();
    weightLog[date] = weight;
    localStorage.setItem('weightLog', JSON.stringify(weightLog));
}

export const getWeightLog = () => {
    const weightLog = localStorage.getItem('weightLog');
    return weightLog ? JSON.parse(weightLog) : {};
}

export const getChecklist = () => {
    const checklist = localStorage.getItem('checklist');
    return checklist ? JSON.parse(checklist) : {};
}

export const saveChecklist = (date: string, checklist: any) => {
    const checklists = getChecklist();
    checklists[date] = checklist;
    localStorage.setItem('checklist', JSON.stringify(checklists));
}