
export type Photo = {
    id: string;
    title: string;
    description: string;
    price: number;
    originalSrc: string; // 本来はセキュアなURL
    previewSrc: string;  // ウォーターマーク付き画像（シミュレーション用）
    width: number;
    height: number;
    tags: string[];
    createdAt: string;
};

export const MOCK_PHOTOS: Photo[] = [
    {
        id: "1",
        title: "東京の夜明け",
        description: "高層ビル群から望む、静寂と喧騒が入り混じる東京の夜明け。",
        price: 3000,
        originalSrc: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26",
        previewSrc: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&q=80",
        width: 6000,
        height: 4000,
        tags: ["風景", "東京", "朝焼け"],
        createdAt: "2024-01-01",
    },
    {
        id: "2",
        title: "雨上がりの紫陽花",
        description: "雨粒をまとった紫陽花が、柔らかな光を反射して輝く瞬間。",
        price: 1500,
        originalSrc: "https://images.unsplash.com/photo-1509043759401-136742328bb3",
        previewSrc: "https://images.unsplash.com/photo-1509043759401-136742328bb3?w=800&q=80",
        width: 4000,
        height: 4000,
        tags: ["花", "自然", "マクロ"],
        createdAt: "2024-06-15",
    },
    {
        id: "3",
        title: "ミニマル・アーキテクチャ",
        description: "コンクリートと光が織りなす、幾何学的で静謐な空間。",
        price: 5000,
        originalSrc: "https://images.unsplash.com/photo-1486718448742-163732cd1544",
        previewSrc: "https://images.unsplash.com/photo-1486718448742-163732cd1544?w=800&q=80",
        width: 5000,
        height: 3500,
        tags: ["建築", "ミニマル", "モノクロ"],
        createdAt: "2024-11-20",
    },
    {
        id: "4",
        title: "森の静寂",
        description: "霧に包まれた深い森。神秘的な空気が漂う。",
        price: 2500,
        originalSrc: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
        previewSrc: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
        width: 6000,
        height: 4000,
        tags: ["自然", "森", "癒し"],
        createdAt: "2024-10-05",
    },
    {
        id: "5",
        title: "カフェの午後",
        description: "温かいコーヒーと柔らかな日差し。リラックスしたひととき。",
        price: 1200,
        originalSrc: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
        previewSrc: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
        width: 4500,
        height: 3000,
        tags: ["ライフスタイル", "カフェ", "コーヒー"],
        createdAt: "2024-12-10",
    },
    {
        id: "6",
        title: "海辺の夕暮れ",
        description: "水平線に沈む太陽が、空と海を黄金色に染め上げる。",
        price: 3500,
        originalSrc: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        previewSrc: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
        width: 5500,
        height: 3600,
        tags: ["海", "夕日", "風景"],
        createdAt: "2024-08-30",
    },
];
