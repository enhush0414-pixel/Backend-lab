# Семинар 02

## Ажиллуулах (VS Code → Terminal)
    npm install
    npm start

Дасгалууд:
    node exercises/01-object.js
    node exercises/02-03-array.js
    node exercises/04-functions.js
    node exercises/06-promise.js

## Шалгах хаягууд
- http://localhost:3000/books → 3 ном
- http://localhost:3000/books?q=NODE → зөвхөн Node
- http://localhost:3000/books/2 → Express
- http://localhost:3000/books/99 → 404
- http://localhost:3000/users → password-гүй 4 хэрэглэгч

## Багшид тайлбарлах
- **Яагаад хоёр файл вэ?** app.js нь HTTP хүсэлтийг, books.js нь өгөгдөл ба функцийг хариуцна.
- **export / import:** export хийсэн зүйлийг өөр файлд import хийж ашиглана. `.js` өргөтгөлийг заавал бичнэ.
- **map, filter, find:** map хувиргана, filter таарсан бүгдийг, find эхний нэгийг авна.
- **Number(req.params.id):** URL-ийн id нь string. "2" === 2 нь false.
- **async / await:** await нь Promise-ийн үр дүнг хүлээнэ. Мартвал хариу `{}` болно.
- **try / catch:** getBookOrThrow алдаа шидэхэд catch барьж 404 буцаана.
- **...safeUser:** password-оос бусад талбарыг шинэ object-д цуглуулна.
