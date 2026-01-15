import { WeddingData, Comment } from './types';

export const WEDDING_DATA: WeddingData = {
  groom: {
    fullName: "Bagas Dwi Septian",
    nickname: "Bagas",
    fatherName: "Bapak Pardiman Abdurrahman",
    motherName: "Ibu Nur Santi"
  },
  bride: {
    fullName: "Lutvi Amalia",
    nickname: "Lutvi",
    fatherName: "Bapak H. Muhammad Jumeno",
    motherName: "Ibu Hj. Turiyah"
  },
  date: "Sabtu, 31 Januari 2026",
  countdownDate: new Date('2026-01-31T08:00:00'),
  akad: {
    time: "08:00 WIB - Selesai",
    location: "Kediaman Mempelai Wanita",
    address: "Blater Kidul RT 02/ RW 07, Jimbaran, Bandungan, Kab. Semarang"
  },
  resepsi: {
    time: "13:00 WIB - Selesai",
    location: "Kediaman Mempelai Wanita",
    address: "Blater Kidul RT 02/ RW 07, Jimbaran, Bandungan, Kab. Semarang"
  },
  mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15832.880537330743!2d110.3708304!3d-7.2157508!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e70817454868015%3A0xc3f8e6b12f717765!2sJimbaran%2C%20Bandungan%2C%20Semarang%20Regency%2C%20Central%20Java!5e0!3m2!1sen!2sid!4v1625648123456!5m2!1sen!2sid",
  googleMapsLink: "https://maps.app.goo.gl/B7BjSzbXwyX2Jjoo7?g_st=ac"
};

export const INITIAL_COMMENTS: Comment[] = [
  {
    id: '1',
    name: 'Keluarga Bapak Prasetyo',
    message: 'Selamat menempuh hidup baru untuk Lutvi dan Bagas. Semoga menjadi keluarga yang sakinah, mawaddah, warahmah. Amin.',
    status: 'Hadir',
    timestamp: new Date('2025-10-01')
  },
  {
    id: '2',
    name: 'Dinda Ayunda',
    message: 'Happy wedding ya guys! Lancar jaya acaranya, barakallah.',
    status: 'Hadir',
    timestamp: new Date('2025-10-02')
  }
];

export const TRADITIONS = [
  {
    icon: "🚿",
    title: "Siraman",
    description: "Ritual pembersihan diri lahir batin bagi kedua calon pengantin sebelum melangsungkan akad nikah sebagai simbol kesiapan memasuki hidup baru."
  },
  {
    icon: "🌙",
    title: "Midodareni",
    description: "Malam terakhir bagi calon pengantin wanita sebelum hari pernikahan, di mana ia menanti turunnya wahyu kecantikan dari para bidadari."
  },
  {
    icon: "🍃",
    title: "Balangan Gantal",
    description: "Saling melempar lintingan daun sirih yang diikat benang putih sebagai simbol penyatuan hati dan cinta kasih yang tulus antar kedua pengantin."
  },
  {
    icon: "💰",
    title: "Kacar Kucur",
    description: "Simbol pemberian nafkah lahir batin dari pengantin pria kepada pengantin wanita untuk kesejahteraan keluarga yang akan dibina."
  }
];

export const GALLERY_PHOTOS = [
  "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80",
  "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
  "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800&q=80",
  "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80",
  "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=800&q=80",
  "https://images.unsplash.com/photo-1525772345713-d44903303491?w=800&q=80"
];