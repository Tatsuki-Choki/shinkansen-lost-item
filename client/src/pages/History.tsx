import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { getAllRecords } from "@/lib/storage";
import { useState, useEffect } from "react";
import type { RideRecord } from "@/lib/storage";
import { ArrowLeft } from "lucide-react";

export default function History() {
  const [, setLocation] = useLocation();
  const [records, setRecords] = useState<RideRecord[]>([]);

  useEffect(() => {
    setRecords(getAllRecords());
  }, []);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* ヘッダー */}
      <header className="bg-primary text-primary-foreground py-4 px-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setLocation("/")}
            className="hover:opacity-80 transition-opacity"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold">乗車履歴</h1>
        </div>
      </header>

      {/* 履歴リスト */}
      <div className="container max-w-2xl py-6 space-y-4">
        {records.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">
              まだ乗車情報が登録されていません
            </p>
            <Button onClick={() => setLocation("/")}>
              新しい乗車情報を入力する
            </Button>
          </div>
        ) : (
          <>
            {records.map((record) => (
              <button
                key={record.id}
                onClick={() => setLocation(`/inquiry/${record.id}`)}
                className="w-full bg-card border border-border rounded-md p-4 hover:bg-accent/10 transition-colors text-left shadow-sm"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {formatDate(record.date)}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {record.time}
                    </span>
                  </div>
                  <div className="font-medium text-lg">
                    {record.departureStation} → {record.arrivalStation}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {record.trainName}
                  </div>
                  <div className="text-sm">
                    {record.carNumber}号車 {record.rowNumber}列目 {record.seat}席
                  </div>
                </div>
              </button>
            ))}
          </>
        )}
      </div>

      {/* 新規入力ボタン */}
      {records.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t border-border">
          <div className="container max-w-2xl">
            <Button
              onClick={() => setLocation("/")}
              className="w-full py-6 text-lg bg-accent hover:bg-accent/90"
            >
              ＋ 新しい乗車情報を入力する
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
