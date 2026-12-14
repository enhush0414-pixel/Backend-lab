function sum(a, b) {
  return a + b;
}

function isExpensive(book) {
  return book.price > 50000;
}

function getTitles(books) {
  return books.map((book) => book.title);
}

function countAvailable(books) {
  return books.filter((book) => book.isAvailable).length;
}

const formatPrice = (price) => `${price}₮`;

const books = [
  { title: "Node", price: 45000, isAvailable: true },
  { title: "Prisma", price: 61000, isAvailable: false }
];

console.log(sum(2, 3));
console.log(isExpensive(books[1]));
console.log(getTitles(books));
console.log(countAvailable(books));
console.log(formatPrice(45000));
