// 4-amaliy ish — js/data.js
// Universitet klubi (IT, robototexnika, kitobxonlar) — ma'lumotlar massivi

const klubElementlari = [
  {
    id: 1,
    nomi: "Arduino asoslari",
    kategoriya: "robototexnika",
    narx: 150000,
    mavjud: true,
    rasm: "rasmlar/arduino.jpg",
    teglar: ["mikrokontroller", "dasturlash", "yangi"]
  },
  {
    id: 2,
    nomi: "Python dasturlash",
    kategoriya: "IT",
    narx: 200000,
    mavjud: true,
    rasm: "rasmlar/python.jpg",
    teglar: ["dasturlash", "backend", "populyar"]
  },
  {
    id: 3,
    nomi: "Robototexnika bo'yicha amaliyot",
    kategoriya: "robototexnika",
    narx: 300000,
    mavjud: false,
    rasm: "rasmlar/robot.jpg",
    teglar: ["amaliyot", "sensor", "motor"]
  },
  {
    id: 4,
    nomi: "Web-dasturlash (HTML/CSS/JS)",
    kategoriya: "IT",
    narx: 250000,
    mavjud: true,
    rasm: "rasmlar/web.jpg",
    teglar: ["frontend", "html", "css", "javascript"]
  },
  {
    id: 5,
    nomi: "3D modellash va chop etish",
    kategoriya: "robototexnika",
    narx: 350000,
    mavjud: true,
    rasm: "rasmlar/3d.jpg",
    teglar: ["3d-print", "modellash", "CAD"]
  },
  {
    id: 6,
    nomi: "Kitob klubi: Sun'iy intellekt",
    kategoriya: "kitobxonlar",
    narx: 0,
    mavjud: true,
    rasm: "rasmlar/ai-book.jpg",
    teglar: ["kitob", "AI", "muhokama"]
  },
  {
    id: 7,
    nomi: "Mobil ilovalar (React Native)",
    kategoriya: "IT",
    narx: 400000,
    mavjud: true,
    rasm: "rasmlar/mobile.jpg",
    teglar: ["mobil", "react-native", "cross-platform"]
  },
  {
    id: 8,
    nomi: "IoT va smart uy tizimlari",
    kategoriya: "robototexnika",
    narx: 280000,
    mavjud: true,
    rasm: "rasmlar/iot.jpg",
    teglar: ["IoT", "sensor", "avtomatika"]
  },
  {
    id: 9,
    nomi: "Kitob klubi: Dasturlash psixologiyasi",
    kategoriya: "kitobxonlar",
    narx: 0,
    mavjud: true,
    rasm: "rasmlar/psych-book.jpg",
    teglar: ["kitob", "psixologiya", "samorivojlanish"]
  },
  {
    id: 10,
    nomi: "Ma'lumotlar bazasi va SQL",
    kategoriya: "IT",
    narx: 180000,
    mavjud: true,
    rasm: "rasmlar/sql.jpg",
    teglar: ["database", "sql", "backend"]
  },
  {
    id: 11,
    nomi: "Raspberry Pi loyihalari",
    kategoriya: "robototexnika",
    narx: 220000,
    mavjud: false,
    rasm: "rasmlar/raspberry.jpg",
    teglar: ["raspberry-pi", "linux", "server"]
  },
  {
    id: 12,
    nomi: "Kitob klubi: Clean Code",
    kategoriya: "kitobxonlar",
    narx: 0,
    mavjud: true,
    rasm: "rasmlar/clean-code.jpg",
    teglar: ["kitob", "clean-code", "best-practices"]
  }
];

// Statistika hisoblash (reduce, find ishlatiladi)
const jamiElementlar = klubElementlari.length;

const ortachaNarx = klubElementlari
  .filter(e => e.narx > 0) // faqat pulli elementlar
  .reduce((sum, e) => sum + e.narx, 0) / klubElementlari.filter(e => e.narx > 0).length;

const engQimmat = klubElementlari
  .filter(e => e.narx > 0)
  .reduce((max, e) => (e.narx > max.narx ? e : max), klubElementlari[0]);

// Global o'zgaruvchilar (boshqa fayllar uchun)
window.klubElementlari = klubElementlari;
window.jamiElementlar = jamiElementlar;
window.ortachaNarx = Math.round(ortachaNarx);
window.engQimmat = engQimmat;