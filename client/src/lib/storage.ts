// 乗車情報の型定義とLocalStorage管理

export interface RideRecord {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  departureStation: string;
  arrivalStation: string;
  trainName: string;
  carNumber: string;
  rowNumber: string;
  seat: string;
  createdAt: number; // timestamp
}

const STORAGE_KEY = 'shinkansen_ride_records';

// すべての乗車記録を取得
export const getAllRecords = (): RideRecord[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data);
  } catch (error) {
    console.error('Failed to load records:', error);
    return [];
  }
};

// 新しい乗車記録を保存
export const saveRecord = (record: Omit<RideRecord, 'id' | 'createdAt'>): RideRecord => {
  const newRecord: RideRecord = {
    ...record,
    id: crypto.randomUUID(),
    createdAt: Date.now(),
  };
  
  const records = getAllRecords();
  records.unshift(newRecord); // 新しい記録を先頭に追加
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    return newRecord;
  } catch (error) {
    console.error('Failed to save record:', error);
    throw error;
  }
};

// 特定の乗車記録を取得
export const getRecordById = (id: string): RideRecord | undefined => {
  const records = getAllRecords();
  return records.find(r => r.id === id);
};

// 乗車記録を削除
export const deleteRecord = (id: string): void => {
  const records = getAllRecords();
  const filtered = records.filter(r => r.id !== id);
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Failed to delete record:', error);
    throw error;
  }
};
