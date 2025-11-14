import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useLocation } from "wouter";
import { saveRecord } from "@/lib/storage";
import StationSelect from "@/components/StationSelect";
import { toast } from "sonner";
import { ArrowLeftRight, Clock } from "lucide-react";

export default function InputForm() {
  const [, setLocation] = useLocation();
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [time, setTime] = useState("12:00");
  const [departureStation, setDepartureStation] = useState("東京");
  const [arrivalStation, setArrivalStation] = useState("新大阪");
  const [trainType, setTrainType] = useState("のぞみ");
  const [customTrainType, setCustomTrainType] = useState("");
  const [trainNumber, setTrainNumber] = useState("");
  const [carNumber, setCarNumber] = useState("1");
  const [rowNumber, setRowNumber] = useState("1");
  const [seat, setSeat] = useState("A");


  const carNumbers = Array.from({ length: 16 }, (_, i) => (i + 1).toString());
  const rowNumbers = Array.from({ length: 20 }, (_, i) => (i + 1));
  const seats = ["A", "B", "C", "D", "E"];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 列車種別の決定（「その他」の場合は手動入力値を使用）
    const finalTrainType = trainType === 'その他' ? customTrainType : trainType;
    
    if (trainType === 'その他' && !customTrainType.trim()) {
      toast.error("列車種別を入力してください");
      return;
    }

    // 列車番号が空欄の場合は「列車番号不明」とする
    const trainName = trainNumber.trim() 
      ? `${finalTrainType}${trainNumber}号`
      : `${finalTrainType}（列車番号不明）`;

    try {
      saveRecord({
        date,
        time,
        departureStation,
        arrivalStation,
        trainName: trainName,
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
      <div className="container max-w-2xl py-6">
      <form onSubmit={handleSubmit} className="space-y-5">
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
            className="w-full max-w-full px-4 py-3 border border-input rounded-md bg-background text-base"
            required
          />
        </div>

        {/* 乗車駅と降車駅 */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="flex-1">
              <StationSelect
                id="departure"
                value={departureStation}
                onChange={setDepartureStation}
                label="乗車駅"
              />
            </div>
            <div className="flex justify-center pt-6">
          <button
            type="button"
            onClick={() => {
              const temp = departureStation;
              setDepartureStation(arrivalStation);
              setArrivalStation(temp);
              toast.success("乗車駅と降車駅を入れ替えました");
            }}
            className="p-2 rounded-full hover:bg-accent/20 transition-colors"
            aria-label="乗車駅と降車駅を入れ替える"
          >
            <ArrowLeftRight className="w-6 h-6 text-primary" />
          </button>
            </div>
            <div className="flex-1">
              <StationSelect
                id="arrival"
                value={arrivalStation}
                onChange={setArrivalStation}
                label="降車駅"
              />
            </div>
          </div>
        </div>

        {/* 乗車時間 */}
        <div className="space-y-2">
          <label htmlFor="time" className="block text-sm font-medium">
            乗車時間
          </label>
          <div className="flex gap-2">
            <input
              id="time"
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="flex-1 px-4 py-3 border border-input rounded-md bg-background text-base"
              required
            />
            <button
              type="button"
              onClick={() => {
                const now = new Date();
                const hours = String(now.getHours()).padStart(2, '0');
                const minutes = String(now.getMinutes()).padStart(2, '0');
                setTime(`${hours}:${minutes}`);
                toast.success("現在時刻を入力しました");
              }}
              className="px-4 py-3 border border-input rounded-md bg-background hover:bg-accent/20 transition-colors flex items-center gap-2"
            >
              <Clock className="w-5 h-5" />
              <span className="text-sm">現在時刻</span>
            </button>
          </div>
        </div>

        {/* 列車種別と番号 */}
        <div className="space-y-2">
          <label className="block text-sm font-medium">
            列車種別
          </label>
          <div className="grid grid-cols-4 gap-2">
            {['のぞみ', 'ひかり', 'こだま', 'みずほ', 'さくら', 'つばめ', 'その他'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setTrainType(type)}
                className={`px-3 py-2 rounded-md border transition-colors text-sm ${
                  trainType === type
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background border-input hover:bg-accent/20'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* その他の場合の手動入力 */}
        {trainType === 'その他' && (
          <div className="space-y-2">
            <label htmlFor="customTrainType" className="block text-sm font-medium">
              列車種別を入力してください
            </label>
            <input
              id="customTrainType"
              type="text"
              value={customTrainType}
              onChange={(e) => setCustomTrainType(e.target.value)}
              placeholder="例: はやぶさ、かがやきなど"
              className="w-full px-4 py-3 border border-input rounded-md bg-background text-base"
              required
            />
          </div>
        )}

        {/* 列車番号 */}
        <div className="space-y-2">
          <label htmlFor="trainNumber" className="block text-sm font-medium">
            列車番号（任意）
          </label>
          <div className="flex items-center gap-2">
            <span className="text-base font-medium">{trainType === 'その他' ? customTrainType || 'その他' : trainType}</span>
            <input
              id="trainNumber"
              type="text"
              value={trainNumber}
              onChange={(e) => setTrainNumber(e.target.value)}
              placeholder="123（空欄可）"
              className="flex-1 px-4 py-3 border border-input rounded-md bg-background text-base"
            />
            <span className="text-base">号</span>
          </div>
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
                    {num}列目
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* 座席選択（ボタン形式） */}
        <div className="space-y-2">
          <label className="block text-sm font-medium">
            座席
          </label>
          <div className="flex items-center justify-center gap-1">
            <div className="flex flex-col items-center">
              <span className="text-xs text-muted-foreground mb-1">窓側</span>
              <div className="flex gap-1">
                {['A', 'B', 'C'].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSeat(s)}
                    className={`w-12 h-12 rounded-md border transition-colors ${
                      seat === s
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-background border-input hover:bg-accent/20'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div className="w-8 text-center text-xs text-muted-foreground">
              通路
            </div>
            <div className="flex flex-col items-center">
              <span className="text-xs text-muted-foreground mb-1">窓側</span>
              <div className="flex gap-1">
                {['D', 'E'].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSeat(s)}
                    className={`w-12 h-12 rounded-md border transition-colors ${
                      seat === s
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-background border-input hover:bg-accent/20'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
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
    </div>
  );
}
