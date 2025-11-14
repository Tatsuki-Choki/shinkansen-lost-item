import { Button } from "@/components/ui/button";
import { useLocation, useRoute } from "wouter";
import { getRecordById } from "@/lib/storage";
import { useState, useEffect } from "react";
import type { RideRecord } from "@/lib/storage";
import { ArrowLeft, Copy, ExternalLink } from "lucide-react";
import { toast } from "sonner";

export default function Inquiry() {
  const [, setLocation] = useLocation();
  const [, params] = useRoute("/inquiry/:id");
  const [record, setRecord] = useState<RideRecord | null>(null);

  useEffect(() => {
    if (params?.id) {
      const found = getRecordById(params.id);
      if (found) {
        setRecord(found);
      } else {
        toast.error("乗車情報が見つかりませんでした");
        setLocation("/history");
      }
    }
  }, [params, setLocation]);

  if (!record) {
    return null;
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return `${date.getMonth() + 1}月${date.getDate()}日`;
  };

  const inquiryText = `${formatDate(record.date)}、${record.time}頃に${record.departureStation}駅から乗車した「${record.trainName}」の${record.carNumber}号車、${record.rowNumber}列目の${record.seat}席です。`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(inquiryText);
      toast.success("テキストをコピーしました");
    } catch (error) {
      toast.error("コピーに失敗しました");
    }
  };

  const contacts = [
    {
      company: "JR東海",
      route: "東海道新幹線（東京～新大阪）",
      url: "https://jr-central.co.jp/info/lost-and-found/",
      description: "チャット/ウェブフォームで24時間受付可能",
    },
    {
      company: "JR西日本",
      route: "山陽新幹線（新大阪～博多）",
      url: "https://www.westjr.co.jp/railroad/lost/",
      description: "お忘れ物チャットサービス",
    },
    {
      company: "JR東日本",
      route: "東北・北海道・上越・北陸新幹線",
      url: "https://www.jreast.co.jp/info/lost.html",
      description: "お忘れ物チャット（電話: 050-2016-1601）",
    },
    {
      company: "JR九州",
      route: "九州新幹線（博多～鹿児島中央）",
      url: "https://www.jrkyushu.co.jp/railway/lost/",
      description: "お忘れ物案内ダイヤル",
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* ヘッダー */}
      <header className="bg-primary text-primary-foreground py-4 px-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setLocation("/history")}
            className="hover:opacity-80 transition-opacity"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold">忘れ物のお問い合わせ</h1>
        </div>
      </header>

      <div className="container max-w-2xl py-6 space-y-8">
        {/* 問い合わせ用テキスト */}
        <section className="space-y-3">
          <h2 className="font-bold text-lg">問い合わせ時にこのままお伝えください</h2>
          <div className="bg-muted/30 border border-border rounded-md p-4 shadow-sm">
            <p className="text-base leading-relaxed mb-4">{inquiryText}</p>
            <Button onClick={handleCopy} variant="outline" className="w-full">
              <Copy className="w-4 h-4 mr-2" />
              テキストをコピー
            </Button>
          </div>
        </section>

        {/* JR各社の問い合わせ先 */}
        <section className="space-y-3">
          <h2 className="font-bold text-lg">JR各社 忘れ物問い合わせ先</h2>
          <p className="text-sm text-muted-foreground">
            乗車した新幹線の会社を選んでお問い合わせください
          </p>
          <div className="space-y-3">
            {contacts.map((contact, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-md p-4 space-y-2 shadow-sm"
              >
                <div className="font-bold text-base">{contact.company}</div>
                <div className="text-sm text-muted-foreground">{contact.route}</div>
                <div className="text-sm">{contact.description}</div>
                <a
                  href={contact.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-primary hover:underline text-sm"
                >
                  問い合わせページを開く
                  <ExternalLink className="w-4 h-4 ml-1" />
                </a>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
