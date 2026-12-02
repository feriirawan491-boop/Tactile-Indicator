import type { Article } from "@/types/article";
const source = {
  title: "Active Travel England — Tactile paving",
  url: "https://www.activetravelengland.gov.uk/planning-active-places/tactile-paving",
};
const dft = {
  title:
    "Department for Transport — Inclusive mobility: using tactile paving surfaces",
  url: "https://www.gov.uk/government/publications/inclusive-mobility-using-tactile-paving-surfaces",
};
export const articles: Article[] = [
  {
    slug: "apa-itu-tactile-indicator",
    title: "Apa itu tactile indicator?",
    summary:
      "Kenali fungsi tactile indicator, pola garis dan titik, serta perannya dalam membantu pengguna membaca jalur.",
    topic: "Dasar",
    featured: true,
    approved: false,
    sources: [source, dft],
    relatedLinks: [
      { label: "Kenali guiding block", href: "/produk/fungsi/guiding-block" },
      { label: "Kenali warning block", href: "/produk/fungsi/warning-block" },
    ],
    sections: [
      {
        id: "informasi-melalui-tekstur",
        title: "Informasi melalui tekstur",
        paragraphs: [
          "Tactile paving menghadirkan informasi yang dapat dirasakan dengan kaki atau tongkat. Tekstur menjadi salah satu cara bagi pengguna dengan hambatan penglihatan untuk membaca lingkungan.",
          "Sumber Active Travel England menjelaskan bahwa permukaan tactile memiliki beberapa jenis dan tujuan. Karena itu, pola tidak semestinya dipilih hanya sebagai dekorasi.",
        ],
      },
      {
        id: "bagian-dari-jalur",
        title: "Bagian dari rancangan jalur",
        paragraphs: [
          "Konsistensi penggunaan dan perawatan merupakan bagian dari rancangan ruang. Jalur perlu dipahami sebagai satu kesatuan bersama kondisi permukaan di sekitarnya.",
          "Artikel ini adalah pengantar. Rujukan Inggris membantu memahami prinsip umum dan bukan pernyataan kepatuhan terhadap aturan Indonesia.",
        ],
      },
    ],
  },
  {
    slug: "perbedaan-guiding-dan-warning",
    title: "Guiding dan warning: dua pola, dua peran.",
    summary:
      "Bedakan petunjuk arah dan isyarat kewaspadaan sebelum memilih produk.",
    topic: "Fungsi",
    approved: true,
    sources: [source, dft],
    relatedLinks: [
      {
        label: "Kategori guiding / pola garis",
        href: "/produk/fungsi/guiding-block",
      },
      {
        label: "Kategori warning / pola titik",
        href: "/produk/fungsi/warning-block",
      },
    ],
    sections: [
      {
        id: "fungsi-sebelum-tampilan",
        title: "Fungsi sebelum tampilan",
        paragraphs: [
          "Pada katalog ini, istilah guiding merujuk pada pola garis untuk petunjuk arah dan warning pada pola titik untuk isyarat kewaspadaan. Pengelompokan ini membantu penelusuran produk.",
          "Panduan resmi Inggris membedakan lebih banyak jenis tactile paving. Istilah ringkas dalam katalog tidak menggantikan klasifikasi teknis yang berlaku pada proyek.",
        ],
      },
      {
        id: "meninjau-penempatan",
        title: "Meninjau penempatan",
        paragraphs: [
          "Tujuan pola harus dibaca bersama konteks jalur. Jangan menyimpulkan lokasi, dimensi, atau susunan pemasangan hanya dari nama kategori.",
          "Tinjau desain dan spesifikasi bersama pihak yang menangani perencanaan aksesibilitas sebelum memesan.",
        ],
      },
    ],
  },
  {
    slug: "checklist-memilih-tactile-indicator",
    title: "Checklist memilih tactile indicator untuk proyek.",
    summary:
      "Bingung memilih tactile indicator? Siapkan informasi area, ukuran, dan kebutuhan pemasangan dengan checklist sederhana ini.",
    topic: "Pemilihan",
    approved: true,
    sources: [],
    relatedLinks: [
      { label: "Jelajahi katalog", href: "/produk" },
      { label: "Baca pertanyaan umum", href: "/faq" },
    ],
    sections: [
      {
        id: "siapkan-konteks",
        title: "Kenali kebutuhan area Anda",
        paragraphs: [
          "Gunakan daftar ini sebagai persiapan diskusi kebutuhan, bukan instruksi teknis pemasangan.",
        ],
        items: [
          "Catat lokasi dan tujuan jalur.",
          "Siapkan foto, denah, atau gambaran permukaan dasar.",
          "Pisahkan kebutuhan petunjuk arah dan peringatan.",
        ],
      },
      {
        id: "konfirmasi-produk",
        title: "Konfirmasi data produk",
        paragraphs: [
          "Minta informasi yang dapat diperiksa sebelum menentukan produk. Jangan menganggap semua varian atau material memiliki spesifikasi sama.",
        ],
        items: [
          "Periksa ukuran, varian, dan metode pemasangan pada dokumen resmi.",
          "Konfirmasikan kebutuhan jumlah dan jadwal pembahasan.",
          "Tanyakan harga, pengiriman, serta kebijakan yang berlaku langsung kepada kontak resmi.",
        ],
      },
    ],
  },
  {
    slug: "jalur-pemandu-permen-pupr",
    title: "Jalur pemandu dalam Permen PUPR 14/2017",
    summary:
      "Rujukan untuk meninjau penempatan pola garis dan titik saat menyusun spesifikasi jalur pemandu.",
    topic: "Fungsi",
    approved: true,
    sources: [
      {
        title: "Permen PUPR 14/PRT/M/2017 di JDIH BPK",
        url: "https://peraturan.bpk.go.id/Details/104477/permen-pupr-no-14prtm2017-tahun-2017",
      },
    ],
    relatedLinks: [
      { label: "Produk pola garis", href: "/produk/fungsi/guiding-block" },
      { label: "Produk pola titik", href: "/produk/fungsi/warning-block" },
    ],
    sections: [
      {
        id: "jalur-pemandu",
        title: "Tinjau rute pada gambar kerja",
        paragraphs: [
          "Permen PUPR 14/PRT/M/2017 membahas jalur pemandu dalam konteks kemudahan bangunan gedung. Mulai dengan memetakan rute dari titik masuk ke tujuan utama. Tandai belokan, perubahan elevasi, dan area peringatan untuk ditinjau bersama perencana.",
        ],
      },
      {
        id: "dokumen-pengadaan",
        title: "Cocokkan dengan dokumen proyek",
        paragraphs: [
          "Periksa ketentuan yang berlaku untuk lokasi dan jenis proyek. Dokumen pengadaan perlu mencantumkan pola, material, dimensi, kontras, dan metode pemasangan yang ditetapkan pada gambar serta spesifikasi kerja.",
        ],
      },
    ],
  },
  {
    slug: "stainless-steel-304-vs-316",
    title: "Memilih grade 304 atau 316 untuk tactile indicator",
    summary:
      "Pertimbangan paparan korosi dan dokumen yang perlu diminta sebelum memilih grade stainless steel.",
    topic: "Pemilihan",
    approved: true,
    sources: [
      {
        title: "Panduan grade stainless steel dari worldstainless",
        url: "https://worldstainless.org/wp-content/uploads/2025/02/stainless-steel-grade-sheets.pdf#page=14",
      },
    ],
    relatedLinks: [
      {
        label: "Tactile indicator stainless steel",
        href: "/produk/material/stainless-steel",
      },
    ],
    sections: [
      {
        id: "lingkungan",
        title: "Catat paparan di lokasi",
        paragraphs: [
          "Grade 316 umumnya lebih tahan terhadap korosi akibat klorida dibandingkan 304. Catat paparan garam, kelembapan, bahan pembersih, dan kondisi luar ruang. Cocokkan grade dengan spesifikasi proyek dan rencana pemeliharaan.",
        ],
      },
      {
        id: "konfirmasi-grade",
        title: "Konfirmasi grade per SKU",
        paragraphs: [
          "Sertakan SKU, grade yang diminta, dan finishing dalam permintaan penawaran. Minta dokumen material sesuai persyaratan persetujuan proyek.",
        ],
      },
    ],
  },
  {
    slug: "hitung-volume-guiding-block-rab",
    title: "Cara menghitung volume guiding block untuk RAB",
    summary:
      "Hitung kebutuhan per meter jalur, lalu pisahkan volume pola garis dan pola titik dalam daftar kuantitas.",
    topic: "Pemilihan",
    approved: true,
    sources: [],
    relatedLinks: [
      { label: "Guiding Block Beton", href: "/produk/guiding-block-beton" },
    ],
    sections: [
      {
        id: "volume",
        title: "Ukur tiap segmen",
        paragraphs: [
          "Bagi panjang tiap segmen dengan panjang modul efektif searah pemasangan, termasuk sambungan sesuai gambar kerja, lalu bulatkan ke atas. Kalikan dengan jumlah baris. Sebagai ilustrasi, satu baris sepanjang 12 m dengan modul efektif 300 mm memerlukan 40 keping sebelum potongan dan cadangan.",
        ],
      },
      {
        id: "daftar-kuantitas",
        title: "Susun daftar kuantitas",
        paragraphs: [
          "Hitung pola titik menurut posisi dan luasan yang ditetapkan. Catat SKU, satuan, volume, potongan, dan cadangan secara terpisah. Konfirmasikan ukuran aktual dan satuan jual sebelum mengunci RAB.",
        ],
      },
    ],
  },
  {
    slug: "persiapan-pemasangan-tactile",
    title: "Checklist pemasangan tactile indicator",
    summary:
      "Data lantai dasar dan pengikat yang perlu dikonfirmasi sebelum pemasangan pelat, stud, strip, atau ubin modular.",
    topic: "Pemilihan",
    approved: true,
    sources: [],
    relatedLinks: [
      {
        label: "Pelat Tactile Stainless Steel",
        href: "/produk/pelat-tactile-stainless-steel",
      },
      {
        label: "Tactile Stud Stainless Steel",
        href: "/produk/stud-stainless-steel",
      },
    ],
    sections: [
      {
        id: "lantai-dasar",
        title: "Periksa lantai dasar",
        paragraphs: [
          "Catat jenis substrat, elevasi akhir, kondisi permukaan, dan paparan air. Tinjau sambungan ke lantai sekitar bersama pelaksana sebelum menentukan detail pemasangan.",
        ],
      },
      {
        id: "pengikat",
        title: "Cocokkan pengikat dengan SKU",
        paragraphs: [
          "Minta metode pemasangan dan detail pengikat untuk SKU yang dipilih. Konfirmasikan dengan dokumen teknis apakah pemasangan memerlukan pin tanam, sistem tempel, atau cara lain. Setujui contoh pemasangan bersama pihak yang berwenang di proyek.",
        ],
      },
    ],
  },
];
