const book = {
  id: 1,
  title: "Node.js Basics",
  author: "Bat",
  price: 45000,
  isAvailable: true
};

console.log(book.title);
console.log(book["title"]);
console.log(book.isbn); 

book.price = 50000; 
console.log(book.price);
