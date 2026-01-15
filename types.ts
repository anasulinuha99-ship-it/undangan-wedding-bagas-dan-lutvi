
export interface Person {
  fullName: string;
  nickname: string;
  fatherName: string;
  motherName: string;
}

export interface WeddingData {
  groom: Person;
  bride: Person;
  date: string;
  countdownDate: Date;
  akad: {
    time: string;
    location: string;
    address: string;
  };
  resepsi: {
    time: string;
    location: string;
    address: string;
  };
  mapUrl: string;
  googleMapsLink: string;
}

export interface Comment {
  id: string;
  name: string;
  message: string;
  status: 'Hadir' | 'Tidak Hadir' | 'Masih Ragu';
  timestamp: Date;
}
