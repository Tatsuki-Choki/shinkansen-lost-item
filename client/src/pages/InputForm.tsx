import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useLocation } from "wouter";
import { saveRecord } from "@/lib/storage";
import { getSortedStations } from "@/data/stations";
import { toast } from "sonner";

export default function InputForm() {
  const [, setLocation] = useLocation();
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [time, setTime] = useState("12:00");
  const [departureStation, setDepartureStation] = useState("東京");
  const [arrivalStation, setArrivalStation] = useState("新大阪");
  const [trainName, setTrainName] = useState("");
  const [carNumber, setCarNumber] = useState("1");
  const [rowNumber, setRowNumber] = useState("1");
  const [seat, setSeat] = useState("A");

  const stations = getSortedStations();
  const carNumbers = Array.from({ length: 16 }, (_, i) => (i + 1).toString());
  const rowNumbers = Array.from({ length: 20 }, (_, i) => (i + 1).toString());
  const seats = ["A", "B", "C", "D", "E"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!trainName.trim()) {
      toast.error("列車名を入力してください");
      return;
    }

    try {
      saveRecord({
        date,
        time,
        departureStation,
        arrivalStation,
        trainName,
        carNumber,
        rowNumber,
        seat,
      });
      toast.success("乗車情報を保存しました");
      setLocation("/history");
    } catch (error) {
      toast.error("保存に失敗しました");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* ヘッダー */}
      <header className="bg-primary text-primary-foreground py-4 px-4">
        <h1 className="text-xl font-bold text-center">乗車情報の入力</h1>
      </header>

      {/* フォーム */}
      <form onSubmit={handleSubmit} className="container max-w-2xl py-6 space-y-6">
        {/* 乗車日 */}
        <div className="space-y-2">
          <label htmlFor="date" className="block text-sm font-medium">
            乗車日
          </label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-3 border border-input rounded-md bg-background text-base"
            required
          />
        </div>

        {/* 乗車駅 */}
        <div className="space-y-2">
          <label htmlFor="departure" className="block text-sm font-medium">
            乗車駅
          </label>
          <select
            id="departure"
            value={departureStation}
            onChange={(e) => setDepartureStation(e.target.value)}
            className="w-full px-4 py-3 border border-input rounded-md bg-background text-base"
            required
          >
            {stations.map((station, index) => (
              <option key={index} value={station.name}>
                {station.isPrimary ? `★ ${station.name}` : station.name}
              </option>
            ))}
          </select>
        </div>

        {/* 降車駅 */}
        <div className="space-y-2">
          <label htmlFor="arrival" className="block text-sm font-medium">
            降車駅
          </label>
          <select
            id="arrival"
            value={arrivalStation}
            onChange={(e) => setArrivalStation(e.target.value)}
            className="w-full px-4 py-3 border border-input rounded-md bg-background text-base"
            required
          >
            {stations.map((station, index) => (
              <option key={index} value={station.name}>
                {station.isPrimary ? `★ ${station.name}` : station.name}
              </option>
            ))}
          </select>
        </div>

        {/* 乗車時間 */}
        <div className="space-y-2">
          <label htmlFor="time" className="block text-sm font-medium">
            乗車時間
          </label>
          <input
            id="time"
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full px-4 py-3 border border-input rounded-md bg-background text-base"
            required
          />
        </div>

        {/* 列車名 */}
        <div className="space-y-2">
          <label htmlFor="trainName" className="block text-sm font-medium">
            列車名
          </label>
          <input
            id="trainName"
            type="text"
            value={trainName}
            onChange={(e) => setTrainName(e.target.value)}
            placeholder="例: のぞみ123号"
            className="w-full px-4 py-3 border border-input rounded-md bg-background text-base"
            required
          />
        </div>

        {/* 座席情報 */}
        <div className="space-y-2">
          <label className="block text-sm font-medium">座席情報</label>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label htmlFor="car" className="block text-xs text-muted-foreground mb-1">
                号車
              </label>
              <select
                id="car"
                value={carNumber}
                onChange={(e) => setCarNumber(e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-sm"
                required
              >
                {carNumbers.map((num) => (
                  <option key={num} value={num}>
                    {num}号車
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="row" className="block text-xs text-muted-foreground mb-1">
                列番号
              </label>
              <select
                id="row"
                value={rowNumber}
                onChange={(e) => setRowNumber(e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-sm"
                required
              >
                {rowNumbers.map((num) => (
                  <option key={num} value={num}>
                    {num}番
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="seat" className="block text-xs text-muted-foreground mb-1">
                席
              </label>
              <select
                id="seat"
                value={seat}
                onChange={(e) => setSeat(e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-sm"
                required
              >
                {seats.map((s) => (
                  <option key={s} value={s}>
                    {s}席
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* ボタン */}
        <div className="space-y-3 pt-4">
          <Button type="submit" className="w-full py-6 text-lg">
            この内容で保存する
          </Button>
          <Button
            type="button"
            variant="outline"
            className="w-full py-6 text-lg"
            onClick={() => setLocation("/history")}
          >
            乗車履歴を見る
          </Button>
        </div>
      </form>
    </div>
  );
}
