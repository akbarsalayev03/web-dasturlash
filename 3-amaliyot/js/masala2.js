// 2-masala. kataHarflarSoni(s) — Satrda harflar sonini qaytaring.
function kataHarflarSoni(s) {
  let son = 0;
  for (let i = 0; i < s.length; i++) {
    const char = s[i];
    if (char >= 'A' && char <= 'Z') {
      son++;
    }
  }
  return son;
}

console.log(kataHarflarSoni("Web Dasturlash UrDU"));  // 5
console.log(kataHarflarSoni("salom"));                // 0
console.log(kataHarflarSoni("JavaScript"));           // 2
console.log(kataHarflarSoni(""));                     // 0
console.log(kataHarflarSoni("ABCdefGHI"));            // 6

// Har bir katta lotin harf (A-Z) sanaydi
