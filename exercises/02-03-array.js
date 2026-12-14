const books = [
  { id: 1, title: "Node", price: 45000, isAvailable: true },
  { id: 2, title: "Express", price: 52000, isAvailable: true },
  { id: 3, title: "Prisma", price: 61000, isAvailable: false },
  { id: 4, title: "JavaScript", price: 38000, isAvailable: true }
];

console.log(books.map((book) => book.title));
console.log(books.map((book) => `${book.title} — ${book.price}`));
console.log(books.length);

console.log(books.filter((book) => book.price < 50000));
console.log(books.filter((book) => book.isAvailable));

console.log(books.find((book) => book.id === 3));
console.log(books.find((book) => book.id === 99)); 
