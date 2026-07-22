export interface WishItem {
  id: string;
  iconName: "heart" | "sparkles" | "sun" | "smile" | "gift" | "star";
  title: string;
  description: string;
  color: string;
}

export interface CardData {
  id: number;
  badge: string;
  title: string;
  subtitle?: string;
  type: "opening" | "memories" | "message" | "wishes" | "surprise";
  paragraphs?: string[];
  quote?: string;
  memories?: {
    image: string;
    caption: string;
    date?: string;
  }[];
  wishes?: WishItem[];
  surpriseData?: {
    cakeTitle: string;
    cakeSubtitle: string;
    wishesPrompt: string;
    secretLetter: string;
  };
}

export interface BirthdayData {
  recipientName: string;
  recipientNickname: string;
  senderName: string;
  birthDate: string; // e.g. "23 Juli"
  relationship: string; // e.g. "Bidadariku", "Orang Tersayang", "My Love"
  audioUrl?: string; // Royalty-free or user provided MP3 link
  cards: CardData[];
}

export const defaultBirthdayData: BirthdayData = {
  recipientName: "[Nama Orang Tersayang]",
  recipientNickname: "[Panggilan Sayang]",
  senderName: "[Nama Kamu]",
  birthDate: "Hari Spesial Ini",
  relationship: "Orang Yang Sangat Berharga",
  // Romantic background music options (using dependable CDN audio or local audio path)
  audioUrl: "/hbd.mp3.mpeg",
  cards: [
    {
      id: 1,
      type: "opening",
      badge: "Hari Yang Sangat Spesial ✨",
      title: "Selamat Ulang Tahun,",
      subtitle: "[Nama Orang Tersayang] ❤️",
      paragraphs: [
        "Hari ini adalah hari di mana dunia menjadi tempat yang jauh lebih indah, karena seseorang yang sangat spesial telah dilahirkan.",
        "Aku sengaja membuatkan surat cinta digital kecil ini khusus untukmu. Tekan tombol di bawah untuk melihat pesan manis yang sudah aku siapkan ya!"
      ]
    },
    {
      id: 2,
      type: "memories",
      badge: "Momen & Kenangan Indah 📸",
      title: "Setiap Detik Bersamamu",
      subtitle: "Adalah Hadiah Terindah yang Pernah Ada",
      paragraphs: [
        "Melihat senyummu selalu punya cara ajaib untuk menenangkan hariku yang paling melelahkan.",
        "Terima kasih telah hadir dan mewarnai setiap sudut kehidupanku dengan kehangatan dan kebaikan hatimu."
      ],
      memories: [
        {
          image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=800&auto=format&fit=crop",
          caption: "Senyuman terindah yang selalu kurindukan",
          date: "Kenangan Spesial"
        },
        {
          image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=800&auto=format&fit=crop",
          caption: "Momen hangat yang selalu tersimpan rapi di dalam hati",
          date: "Hari Bahagia"
        },
        {
          image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=800&auto=format&fit=crop",
          caption: "Langkah demi langkah yang kita lewati bersama",
          date: "Selamanya"
        }
      ]
    },
    {
      id: 3,
      type: "message",
      badge: "Ungkapan Dari Lubuk Hati 💌",
      title: "Sebuah Pesan Untukmu",
      quote: "Di antara jutaan orang di dunia ini, menemukanmu adalah salah satu keajaiban terbesar dalam hidupku.",
      paragraphs: [
        "Selamat bertambah usia, sayang! Di usiamu yang baru ini, aku berdoa agar kamu selalu dikelilingi oleh kebahagiaan yang melimpah, kedamaian hati, dan kesehatan yang tak pernah putus.",
        "Jangan pernah ragu pada kemampuan dirimu sendiri. Kamu adalah sosok yang begitu kuat, hebat, dan berharga.",
        "Di mana pun kamu berada, ketahuilah bahwa ada aku yang selalu mendukungmu, membanggakanmu, dan mencintaimu dengan tulus."
      ]
    },
    {
      id: 4,
      type: "wishes",
      badge: "Doa & Harapan Terbaik 🌟",
      title: "Harapanku Untuk Harimu",
      subtitle: "Semoga semua doa baik ini dikabulkan Tuhan untukmu",
      wishes: [
        {
          id: "w1",
          iconName: "heart",
          title: "Bahagia Selalu",
          description: "Semoga hatimu selalu dipenuhi oleh sukacita dan kehangatan di setiap harinya.",
          color: "from-rose-400 to-pink-500"
        },
        {
          id: "w2",
          iconName: "sparkles",
          title: "Impian Terwujud",
          description: "Semoga semua cita-cita dan impian manismu dimudahkan langkahnya hingga tercapai.",
          color: "from-amber-400 to-orange-400"
        },
        {
          id: "w3",
          iconName: "sun",
          title: "Kesehatan & Panjang Umur",
          description: "Diberi kesehatan yang senantiasa prima serta umur panjang yang penuh berkah.",
          color: "from-emerald-400 to-teal-500"
        },
        {
          id: "w4",
          iconName: "star",
          title: "Langgeng Bersama",
          description: "Semoga kita bisa terus saling menggenggam tangan melewati setiap musim kehidupan.",
          color: "from-purple-400 to-pink-500"
        }
      ]
    },
    {
      id: 5,
      type: "surprise",
      badge: "Momen Puncak & Kejutan 🎁",
      title: "Waktunya Make A Wish!",
      subtitle: "Tiup lilin kue ulang tahunmu dan buka surat rahasia",
      surpriseData: {
        cakeTitle: "Kue Ulang Tahun Spesial Untukmu 🎂",
        cakeSubtitle: "Tekan kue atau tombol di bawah untuk meniup lilin!",
        wishesPrompt: "Sebelum meniup lilin, utarakan satu keinginan manismu di dalam hati...",
        secretLetter: "Terima kasih sudah menjadi bagian terpenting dalam hidupku. Selamat ulang tahun sekali lagi, cintaku! Semoga tahun ini membawa sejuta kebaikan untukmu. - Dari seseorang yang mencintaimu ❤️"
      }
    }
  ]
};
