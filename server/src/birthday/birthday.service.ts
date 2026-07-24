import { Injectable } from '@nestjs/common';

export interface SlideContent {
  image: string;
  caption: string;
  detail: string;
}

export interface Episode {
  id: number;
  number: number;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  progressPercent: number;
  year: string;
  thumbnail: string;
  bgImage: string;
  quote: string;
  matchScore: string;
  ageRating: string;
  quality: string;
  slides: SlideContent[];
  familyNote?: string;
  videoUrl?: string;
}

export interface HeroData {
  label: string;
  title: string;
  badgeMatch: string;
  year: string;
  ageRating: string;
  seasons: string;
  quality: string;
  description: string;
  bgImage: string;
  fatherPortrait: string;
  birthDate: string;
  birthPlace: string;
  biography: string;
  stats: { label: string; value: string }[];
}

export interface MemoryPhoto {
  id: string;
  title: string;
  year: string;
  location: string;
  imageUrl: string;
  category: string;
  description: string;
  likes: number;
}

export interface FatherQuote {
  id: string;
  quote: string;
  context: string;
  year: string;
}

export interface Wish {
  id: string;
  senderName: string;
  relation: string;
  message: string;
  date: string;
}

@Injectable()
export class BirthdayService {
  private hero: HeroData = {
    label: 'FILM KELUARGA',
    title: 'SELAMAT ULANG TAHUN',
    badgeMatch: '100% Dicintai Keluarga',
    year: '2026',
    ageRating: 'Semua Umur',
    seasons: '1 Musim',
    quality: 'HD',
    description:
      'Selamat ulang tahun untuk bapak yang ke 54 dari keluarga tercinta bapak',
    bgImage: '/images/kenangan/Foto bapak pas bantu mama jualan.jpeg',
    fatherPortrait: '/images/hero/portrait.jpg',
    birthDate: '12 Agustus 1960',
    birthPlace: 'Yogyakarta, Indonesia',
    biography:
      'Lahir di kaki pegunungan Yogyakarta, Ayah adalah sosok pemberani yang senantiasa menempatkan kebahagiaan keluarga di atas segalanya.',
    stats: [
      { label: 'Tahun Mengabdi', value: '40+ Tahun' },
      { label: 'Nilai Utama', value: 'Kejujuran & Ketulusan' },
      { label: 'Anak & Cucu', value: '3 Anak, 4 Cucu' },
    ],
  };

  private episodes: Episode[] = [
    {
      id: 1,
      number: 1,
      title: 'Selamat Ulang Tahun Bapak',
      subtitle: 'Terima kasih atas semua pengorbananmu.',
      description:
        'Persembahan istimewa dari seluruh keluarga tercinta. Doa, harapan, cinta, dan apresiasi setinggi langit untuk pahlawan kami.',
      duration: '36 Detik',
      progressPercent: 100,
      year: '2026',
      matchScore: '100% Dicintai',
      ageRating: 'SU',
      quality: '4K HD',
      thumbnail: '/images/thumbnail/thumbnail-1.jpg',
      bgImage: '/images/slides/slide-1.jpg',
      quote:
        'Selamat Ulang Tahun, Bapak!\n\nSetiap perjuangan Bapak adalah alasan kami bisa berdiri sejauh ini. Setiap doa dan kerja keras Bapak adalah bentuk cinta yang akan selalu kami kenang. Semoga Tuhan selalu menjaga kesehatan, memanjangkan umur, melimpahkan rezeki, dan memberikan kebahagiaan dalam setiap langkah kehidupan Bapak. Terima kasih telah menjadi rumah, pelindung, dan kekuatan bagi keluarga ini.\n\nBapak adalah kebanggaan kami, hari ini, besok, dan selamanya.',
      slides: [
        {
          image: '/images/slides/slide-1.jpg',
          caption: 'Lilin Doa & Syukur Ulang Tahun',
          detail:
            'Malam penuh berkah memperingati bertambahnya usia Ayah. Kami bersyukur memiliki Ayah hebat seperti Ayah.',
        },
        {
          image: '/images/slides/slide-2.jpg',
          caption: 'Cinta Kami yang Tak Pernah Putus',
          detail:
            'Terima kasih atas setiap tetes keringat, setiap doa malam, dan petunjuk hidup yang Ayah berikan.',
        },
        {
          image: '/images/slides/slide-3.jpg',
          caption: 'Meja Masa Kecil yang Penuh Kenangan',
          detail:
            'Setiap hidangan di meja ini adalah cerita cinta tanpa syarat dari tangan Ayah dan Ibu.',
        },
        {
          image: '/images/slides/slide-4.jpg',
          caption: 'Perjalanan Panjang Penuh Pengorbanan',
          detail:
            'Puluh-puluh tahun Ayah bekerja keras, tidak pernah mengeluh, demi masa depan kami semua.',
        },
        {
          image: '/images/slides/slide-5.jpg',
          caption: 'Harapan Baru di Usia Baru',
          detail:
            'Di usia yang baru ini, kami berdoa Ayah selalu diberi kesehatan, kebahagiaan, dan kedamaian.',
        },
      ],
      familyNote:
        'Dengan seluruh cinta dari,\n\nMama dan Anak-Anak Bapak Tercinta. ❤️',
      videoUrl: '/video/video-ultah-bapak.mp4',
    },
  ];

  private photos: MemoryPhoto[] = [
    {
      id: 'm1',
      title: 'Foto Bapak Pas Bantu Mama Jualan',
      year: '—',
      location: '—',
      imageUrl: '/images/kenangan/Foto bapak pas bantu mama jualan.jpeg',
      category: 'Keluarga',
      description: 'Momen Bapak membantu Mama berjualan.',
      likes: 0,
    },
    {
      id: 'm2',
      title: 'Foto Bersama',
      year: '—',
      location: '—',
      imageUrl: '/images/kenangan/foto bersama.png',
      category: 'Keluarga',
      description: 'Foto kebersamaan keluarga.',
      likes: 0,
    },
    {
      id: 'm3',
      title: 'Foto Kelulusan Bersama Keluarga',
      year: '—',
      location: '—',
      imageUrl: '/images/kenangan/foto Kelulusan Bersama keluarga.jpeg',
      category: 'Keluarga',
      description: 'Momen kelulusan dirayakan bersama keluarga.',
      likes: 0,
    },
    {
      id: 'm4',
      title: 'Mau Pulang Ke Kampung Opung Dengan Mobil Pertama Tapi Gagal Karna Mogok Di Medan',
      year: '—',
      location: 'Medan',
      imageUrl: '/images/kenangan/foto mau pulang kekampung opung dengan mobil pertama tapi gagal karna mogok di medan.jpeg',
      category: 'Liburan',
      description: 'Perjalanan pulang ke kampung Opung dengan mobil pertama yang sayangnya mogok di perjalanan.',
      likes: 0,
    },
    {
      id: 'm5',
      title: 'Foto Pertama Kali Di Jamtos',
      year: '—',
      location: '—',
      imageUrl: '/images/kenangan/Foto pertama kali di jamtos.jpeg',
      category: 'Liburan',
      description: 'Momen pertama kali berkunjung ke Jamtos.',
      likes: 0,
    },
    {
      id: 'm6',
      title: 'Foto Pertama Kali Di Pantai Pasir Putih Porsea',
      year: '—',
      location: 'Porsea',
      imageUrl: '/images/kenangan/foto pertama kali di pantai pasir putih porsea.jpeg',
      category: 'Liburan',
      description: 'Kunjungan pertama ke Pantai Pasir Putih Porsea.',
      likes: 0,
    },
    {
      id: 'm7',
      title: 'Foto Senyum Orang Tua Kami Tercinta',
      year: '—',
      location: '—',
      imageUrl: '/images/kenangan/Foto Senyum orangtua kami Tercinta.jpeg',
      category: 'Keluarga',
      description: 'Senyum hangat dari orang tua tercinta.',
      likes: 0,
    },
    {
      id: 'm8',
      title: 'Foto Siapudan Dengan Mama',
      year: '—',
      location: '—',
      imageUrl: '/images/kenangan/foto siapudan dengan mama.jpeg',
      category: 'Keluarga',
      description: 'Momen kebersamaan Siapudan dan Mama.',
      likes: 0,
    },
    {
      id: 'm9',
      title: 'Foto Kami Senyum Bersama Di Pantai Pasir Putih Porsea',
      year: '—',
      location: 'Porsea',
      imageUrl: '/images/kenangan/ini juga foto kami senyum bersama di pantai pasir putih porsea.jpeg',
      category: 'Liburan',
      description: 'Tawa dan senyum kebersamaan di Pantai Pasir Putih Porsea.',
      likes: 0,
    },
    {
      id: 'm10',
      title: 'Sangat Cocok Dan Mama Salting Dilihatin Bapak',
      year: '—',
      location: '—',
      imageUrl: '/images/kenangan/Sangat cocok dan mama salting dilihatin bapak.jpeg',
      category: 'Keluarga',
      description: 'Momen manis Bapak dan Mama yang selalu terlihat serasi.',
      likes: 0,
    },
    {
      id: 'm11',
      title: 'So Sweet Banget',
      year: '—',
      location: '—',
      imageUrl: '/images/kenangan/so sweet banget.jpeg',
      category: 'Keluarga',
      description: 'Momen manis penuh cinta.',
      likes: 0,
    },
  ];

  private quotes: FatherQuote[] = [
    {
      id: 'q1',
      quote: 'Segala sesuatu yang dikerjakan dengan niat tulus dan kejujuran akan membawa ketenangan di kemudian hari.',
      context: 'Pesan Ayah saat anak-anak mulai meniti karir',
      year: '2010',
    },
    {
      id: 'q2',
      quote: 'Jangan pernah malu hidup sederhana, tapi malulah jika tampak mewah dari hasil yang tak jujur.',
      context: 'Wejangan hangat di meja makan',
      year: '2015',
    },
    {
      id: 'q3',
      quote: 'Keluarga adalah rumah sejati tempat cinta selalu kembali dan saling menguatkan.',
      context: 'Pesan saat kumpul Idul Fitri',
      year: '2022',
    },
  ];

  private wishes: Wish[] = [];

  getHero(): HeroData {
    return this.hero;
  }

  getEpisodes(): Episode[] {
    return this.episodes;
  }

  getEpisode(id: number): Episode | undefined {
    return this.episodes.find((e) => e.id === id);
  }

  getPhotos(): MemoryPhoto[] {
    return this.photos;
  }

  getQuotes(): FatherQuote[] {
    return this.quotes;
  }

  getWishes(): Wish[] {
    return this.wishes;
  }

  addWish(wish: Omit<Wish, 'id' | 'date'>): Wish {
    const newWish: Wish = {
      ...wish,
      id: `w${Date.now()}`,
      date: new Date().toISOString(),
    };
    this.wishes.unshift(newWish);
    return newWish;
  }
}
