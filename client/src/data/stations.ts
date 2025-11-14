// 新幹線駅マスターデータ

export interface Station {
  name: string;
  isPrimary: boolean;
  kana?: string;
}

export const stations: Station[] = [
  { name: '東京', isPrimary: true },
  { name: '名古屋', isPrimary: true },
  { name: '新大阪', isPrimary: true },
  { name: '博多', isPrimary: true },
  
  { name: '相生', isPrimary: false, kana: 'あ行' },
  { name: '厚狭', isPrimary: false, kana: 'あ行' },
  { name: '新青森', isPrimary: false, kana: 'あ行' },
  { name: '新尾道', isPrimary: false, kana: 'あ行' },
  { name: '新大牟田', isPrimary: false, kana: 'あ行' },
  { name: '新鳥栖', isPrimary: false, kana: 'あ行' },
  { name: '新八代', isPrimary: false, kana: 'あ行' },
  { name: '新函館北斗', isPrimary: false, kana: 'あ行' },
  { name: '新花巻', isPrimary: false, kana: 'あ行' },
  { name: '新富士', isPrimary: false, kana: 'あ行' },
  { name: '新水俣', isPrimary: false, kana: 'あ行' },
  { name: '新山口', isPrimary: false, kana: 'あ行' },
  { name: '新横浜', isPrimary: false, kana: 'あ行' },
  { name: '新岩国', isPrimary: false, kana: 'あ行' },
  { name: '新倉敷', isPrimary: false, kana: 'あ行' },
  { name: '新神戸', isPrimary: false, kana: 'あ行' },
  { name: '新高岡', isPrimary: false, kana: 'あ行' },
  { name: '新玉名', isPrimary: false, kana: 'あ行' },
  { name: '新潟', isPrimary: false, kana: 'あ行' },
  { name: '新白河', isPrimary: false, kana: 'あ行' },
  { name: '新下関', isPrimary: false, kana: 'あ行' },
  { name: '熱海', isPrimary: false, kana: 'あ行' },
  { name: '安中榛名', isPrimary: false, kana: 'あ行' },
  { name: '飯山', isPrimary: false, kana: 'あ行' },
  { name: '出水', isPrimary: false, kana: 'あ行' },
  { name: '上野', isPrimary: false, kana: 'あ行' },
  { name: '宇都宮', isPrimary: false, kana: 'あ行' },
  { name: '浦佐', isPrimary: false, kana: 'あ行' },
  { name: '小田原', isPrimary: false, kana: 'あ行' },
  { name: '小倉', isPrimary: false, kana: 'あ行' },
  { name: '岡山', isPrimary: false, kana: 'あ行' },
  { name: '奥津軽いまべつ', isPrimary: false, kana: 'あ行' },
  
  { name: '掛川', isPrimary: false, kana: 'か行' },
  { name: '鹿児島中央', isPrimary: false, kana: 'か行' },
  { name: '金沢', isPrimary: false, kana: 'か行' },
  { name: 'ガーラ湯沢', isPrimary: false, kana: 'か行' },
  { name: '上毛高原', isPrimary: false, kana: 'か行' },
  { name: '軽井沢', isPrimary: false, kana: 'か行' },
  { name: '川内', isPrimary: false, kana: 'か行' },
  { name: '岐阜羽島', isPrimary: false, kana: 'か行' },
  { name: '北上', isPrimary: false, kana: 'か行' },
  { name: '木古内', isPrimary: false, kana: 'か行' },
  { name: '京都', isPrimary: false, kana: 'か行' },
  { name: '郡山', isPrimary: false, kana: 'か行' },
  { name: '熊本', isPrimary: false, kana: 'か行' },
  { name: '越後湯沢', isPrimary: false, kana: 'か行' },
  { name: '古川', isPrimary: false, kana: 'か行' },
  { name: '小山', isPrimary: false, kana: 'か行' },
  
  { name: '佐久平', isPrimary: false, kana: 'さ行' },
  { name: '三条燕', isPrimary: false, kana: 'さ行' },
  { name: '静岡', isPrimary: false, kana: 'さ行' },
  { name: '品川', isPrimary: false, kana: 'さ行' },
  { name: '白石蔵王', isPrimary: false, kana: 'さ行' },
  { name: '新庄', isPrimary: false, kana: 'さ行' },
  { name: '仙台', isPrimary: false, kana: 'さ行' },
  
  { name: '高崎', isPrimary: false, kana: 'た行' },
  { name: '田沢湖', isPrimary: false, kana: 'た行' },
  { name: '筑後船小屋', isPrimary: false, kana: 'た行' },
  { name: '敦賀', isPrimary: false, kana: 'た行' },
  { name: '燕三条', isPrimary: false, kana: 'た行' },
  { name: '徳山', isPrimary: false, kana: 'た行' },
  { name: '富山', isPrimary: false, kana: 'た行' },
  { name: '豊橋', isPrimary: false, kana: 'た行' },
  
  { name: '長岡', isPrimary: false, kana: 'な行' },
  { name: '長野', isPrimary: false, kana: 'な行' },
  { name: '那須塩原', isPrimary: false, kana: 'な行' },
  { name: '西明石', isPrimary: false, kana: 'な行' },
  { name: '二戸', isPrimary: false, kana: 'な行' },
  
  { name: '八戸', isPrimary: false, kana: 'は行' },
  { name: '浜松', isPrimary: false, kana: 'は行' },
  { name: '東広島', isPrimary: false, kana: 'は行' },
  { name: '姫路', isPrimary: false, kana: 'は行' },
  { name: '福井', isPrimary: false, kana: 'は行' },
  { name: '福島', isPrimary: false, kana: 'は行' },
  { name: '福山', isPrimary: false, kana: 'は行' },
  { name: '本庄早稲田', isPrimary: false, kana: 'は行' },
  
  { name: '水沢江刺', isPrimary: false, kana: 'ま行' },
  { name: '三河安城', isPrimary: false, kana: 'ま行' },
  { name: '三島', isPrimary: false, kana: 'ま行' },
  { name: '三原', isPrimary: false, kana: 'ま行' },
  { name: '盛岡', isPrimary: false, kana: 'ま行' },
  
  { name: '米沢', isPrimary: false, kana: 'や行' },
  { name: '米原', isPrimary: false, kana: 'や行' },
];

export const getSortedStations = (): Station[] => {
  const primary = stations.filter(s => s.isPrimary);
  const others = stations.filter(s => !s.isPrimary);
  return [...primary, ...others];
};

export const kanaOrder = ['あ行', 'か行', 'さ行', 'た行', 'な行', 'は行', 'ま行', 'や行'];
