import { getBooksFromDb } from "../src/books.js";

console.log(getBooksFromDb()); 
console.log(await getBooksFromDb()); 
