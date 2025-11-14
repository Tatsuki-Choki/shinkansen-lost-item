import { stations, kanaOrder } from "@/data/stations";

interface StationSelectProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  label: string;
}

export default function StationSelect({ id, value, onChange, label }: StationSelectProps) {
  const primaryStations = stations.filter(s => s.isPrimary);
  const otherStations = stations.filter(s => !s.isPrimary);
  
  // 五十音順にグループ化
  const stationsByKana: { [key: string]: typeof stations } = {};
  otherStations.forEach(station => {
    const kana = station.kana || 'その他';
    if (!stationsByKana[kana]) {
      stationsByKana[kana] = [];
    }
    stationsByKana[kana].push(station);
  });

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 border border-input rounded-md bg-background text-base"
        required
      >
        {/* 主要駅 */}
        {primaryStations.map((station, index) => (
          <option key={`primary-${index}`} value={station.name}>
            ★ {station.name}
          </option>
        ))}
        
        {/* 区切り線（視覚的効果のため） */}
        <option disabled>──────────────</option>
        
        {/* 五十音順のグループ */}
        {kanaOrder.map(kana => {
          if (!stationsByKana[kana]) return null;
          return (
            <optgroup key={kana} label={`【${kana}】`}>
              {stationsByKana[kana].map((station, index) => (
                <option key={`${kana}-${index}`} value={station.name}>
                  {station.name}
                </option>
              ))}
            </optgroup>
          );
        })}
      </select>
    </div>
  );
}
