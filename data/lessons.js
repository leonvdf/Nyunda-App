// Dataset pelajaran NyundaYu
// Setiap kategori berisi array soal. Tambahkan kategori baru di sini.

const LESSONS = {
  salam: {
    title: "Salam",
    emoji: "👋",
    questions: [
      { type: "mc", q: "Naon hartosna kata ieu?", word: "Wilujeng sumping", latin: "/wi-lu-jeng sum-ping/", choices: ["Selamat datang", "Sampai jumpa", "Selamat malam", "Permisi"], answer: "Selamat datang", emoji: "👋" },
      { type: "mc", q: "Pilih terjemahan yang benar!", word: "Punten", latin: "/pun-ten/", choices: ["Terima kasih", "Permisi/Maaf", "Silakan", "Selamat"], answer: "Permisi/Maaf", emoji: "🤝" },
      { type: "mc", q: 'Naon hartosna "Mangga"?', word: "Mangga", latin: "/mang-ga/", choices: ["Silakan", "Tidak", "Mungkin", "Terima kasih"], answer: "Silakan", emoji: "🫱" },
      { type: "mc", q: 'Naon hartosna "Kumaha damang?"', word: "Kumaha damang?", latin: "/ku-ma-ha da-mang/", choices: ["Mau kemana?", "Apa kabar?", "Siapa nama?", "Berapa harga?"], answer: "Apa kabar?", emoji: "💬" },
      { type: "mc", q: "Pilih ucapan perpisahan dalam Basa Sunda!", word: "Selamat tinggal", latin: "", choices: ["Wilujeng sumping", "Wilujeng enjing", "Wilujeng wengi", "Wilujeng angkat"], answer: "Wilujeng angkat", emoji: "🚶" },
      { type: "bank", q: "Susun jadi kalimat sapaan nu bener!", prompt: "Selamat pagi, Bapak", words: ["Wilujeng", "enjing,", "Bapa"], answer: ["Wilujeng", "enjing,", "Bapa"], emoji: "🌅" }
    ]
  },
  alam: {
    title: "Alam",
    emoji: "🌿",
    questions: [
      { type: "mc", q: "Naon hartosna kata ieu dina basa Indonesia?", word: "Cai", latin: "/ca-i/", choices: ["Angin", "Air", "Api", "Tanah"], answer: "Air", emoji: "🌊" },
      { type: "mc", q: 'Naon hartosna "Tangkal"?', word: "Tangkal", latin: "/tang-kal/", choices: ["Daun", "Akar", "Pohon", "Bunga"], answer: "Pohon", emoji: "🌳" },
      { type: "mc", q: 'Pilih arti kata "Panonpoé"!', word: "Panonpoé", latin: "/pa-non-po-é/", choices: ["Bulan", "Bintang", "Matahari", "Awan"], answer: "Matahari", emoji: "☀️" },
      { type: "mc", q: "Naon hartosna kata ieu?", word: "Hujan", latin: "/hu-jan/", choices: ["Kemarau", "Hujan", "Panas", "Berawan"], answer: "Hujan", emoji: "🌧️" },
      { type: "mc", q: 'Naon hartosna "Poyan"?', word: "Poyan", latin: "/po-yan/", choices: ["Berjemur", "Berenang", "Tidur siang", "Mencuci"], answer: "Berjemur", emoji: "🏖️" },
      { type: "mc", q: 'Pilih arti kata "Angin"!', word: "Angin", latin: "/a-ngin/", choices: ["Hujan", "Api", "Angin", "Salju"], answer: "Angin", emoji: "🌬️" },
      { type: "mc", q: 'Naon hartosna "Daun"?', word: "Daun", latin: "/da-un/", choices: ["Daun", "Akar", "Batang", "Buah"], answer: "Daun", emoji: "🍃" },
      { type: "type", q: "Tulis dina Basa Sunda:", prompt: "Pohon", answer: "Tangkal", hint: "(Petunjuk: T_ngk_l)", emoji: "🌳" },
      { type: "bank", q: "Susun jadi kalimat anu bener!", prompt: "Panonpoé caang pisan = Matahari sangat terang", words: ["caang", "Panonpoé", "pisan"], answer: ["Panonpoé", "caang", "pisan"], emoji: "☀️" },
      { type: "bank", q: "Susun kecap ieu jadi kalimat!", prompt: "Cai di walungan = Air di sungai", words: ["di", "Cai", "walungan"], answer: ["Cai", "di", "walungan"], emoji: "🏞️" },
      { type: "bank", q: "Susun jadi kalimat anu pas!", prompt: "Budak keur poyan = Anak sedang berjemur", words: ["poyan", "Budak", "keur"], answer: ["Budak", "keur", "poyan"], emoji: "🏖️" }
    ]
  },
  lemes: {
    title: "Sunda Lemes & Loma",
    emoji: "🗣️",
    questions: [
      { type: "mc", q: 'Bahasa lemesna "kuring" nyaeta?', word: "Kuring", latin: "/ku-ring/", choices: ["Abdi", "Sia", "Urang", "Aing"], answer: "Abdi", emoji: "🙋" },
      { type: "mc", q: 'Bahasa Sunda anu lemes tina kecap "Iya"?', word: "Iya", latin: "/i-ya/", choices: ["Enya", "He'eh", "Tikosewad", "Muhun"], answer: "Muhun", emoji: "✅" },
      { type: "mc", q: 'Bahasa Sunda lemes keur batur tina kecap "Dahar"?', word: "Dahar (batur)", latin: "/da-har/", choices: ["Tuang", "Nyatu", "Lelebok", "Nyusruk"], answer: "Tuang", emoji: "🍚" },
      { type: "mc", q: 'Bahasa Sunda lemes keur sorangan tina kecap "Dahar"?', word: "Dahar (sorangan)", latin: "/da-har/", choices: ["Tisereuleu", "Nyatu", "Lelebok", "Neda"], answer: "Neda", emoji: "🍽️" },
      { type: "mc", q: 'Bahasa Sunda Loma tina kecap "Anjeun"?', word: "Anjeun", latin: "/an-jeun/", choices: ["Sia", "Maneh", "Kukulutus", "Tikusruk"], answer: "Maneh", emoji: "🫵" },
      { type: "mc", q: 'Bahasa Sunda Lemes tina kecap "Saré"?', word: "Saré", latin: "/sa-ré/", choices: ["Nginum", "Kulem", "Dahar", "Solat"], answer: "Kulem", emoji: "😴" },
      { type: "mc", q: 'Bahasa Sundana "Mata"?', word: "Mata", latin: "/ma-ta/", choices: ["Kicik", "Soca", "Irung", "Biwir"], answer: "Soca", emoji: "👁️" },
      { type: "mc", q: 'Bahasa Sundana "Belajar"?', word: "Belajar", latin: "/bə-la-jar/", choices: ["Diajar", "Maen bal", "Mandi", "Leleson"], answer: "Diajar", emoji: "📚" },
      { type: "mc", q: 'Naon ari bahasa sundana "Permisi"?', word: "Permisi", latin: "/pər-mi-si/", choices: ["Punteun", "Awas", "Neda", "Biwir"], answer: "Punteun", emoji: "🙏" },
      { type: "mc", q: 'Naon ari bahasa sundana "Terimakasih"?', word: "Terima kasih", latin: "/tə-ri-ma ka-sih/", choices: ["Hatur Nuhun", "Wilujeng sumping", "Hatur tengkyu", "Hatur haturan"], answer: "Hatur Nuhun", emoji: "🙏" }
    ]
  }
};

// Kamus cepat untuk halaman utama
const QUICK_VOCAB = [
  { sunda: "Tangkal", indo: "Pohon", tag: "Alam", icon: "🌳" },
  { sunda: "Panonpoé", indo: "Matahari", tag: "Alam", icon: "☀️" },
  { sunda: "Hujan", indo: "Hujan", tag: "Alam", icon: "🌧️" },
  { sunda: "Hatur nuhun", indo: "Terima kasih", tag: "Salam", icon: "🙏" }
];
