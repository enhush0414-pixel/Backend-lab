# Movie API — BED411 Backend бие даалт

**Сэдэв:** Кино (Genre, Director, Movie, Review)  
**Технологи:** Node.js, Express, PostgreSQL, Prisma ORM, Swagger, Postman

## 1. Шаардлага
- Node.js 20+ болон npm
- PostgreSQL 14+
- VS Code

## 2. Ажиллуулах

```bash
npm install
cp .env.example .env
```

`.env` файлын `DATABASE_URL` утгад өөрийн PostgreSQL хэрэглэгчийн нэр, нууц үг, порт, database нэрийг оруулна. Жишээ:

```env
DATABASE_URL="postgresql://postgres:123456@localhost:5432/movie_api?schema=public"
PORT=3000
```

PostgreSQL дээр `movie_api` нэртэй database үүсгээд:

```bash
npx prisma generate
npx prisma migrate dev --name init
npm run seed
npm run dev
```

Сервер `http://localhost:3000` дээр асна. `http://localhost:3000/health` нь `{ "status": "ok" }`, Swagger нь `http://localhost:3000/docs`.

## 3. Хавтасны бүтэц

```text
movie-api/
├── prisma/
│   ├── schema.prisma       # Database model ба relation
│   └── seed.js             # Жишээ өгөгдөл
├── src/
│   ├── app.js              # Express тохиргоо, route холболт
│   ├── db.js               # PrismaClient
│   ├── controllers/        # Бизнес логик, Prisma query
│   ├── middleware/         # logger, validate, notFound, errorHandler
│   ├── routes/             # URL ба controller холбох
│   └── utils/              # Давтагдах helper функцүүд
├── openapi.yaml            # Swagger баримтжуулалт
├── postman_collection.json # Postman хүсэлтүүд
├── .env.example
└── README.md
```

## 4. Database загвар ба устгалтын дүрэм
- **Genre → Movie:** нэг төрөл олон кинотой. `onDelete: Restrict`: кинотой genre-г устгахыг хориглоно. Controller 409 буцаана.
- **Director → Movie:** нэг найруулагч олон кинотой. `onDelete: SetNull`: найруулагч устахад кино үлдэж `directorId` null болно.
- **Movie → Review:** нэг кино олон сэтгэгдэлтэй. `onDelete: Cascade`: кино устахад сэтгэгдлүүд хамт устна.
- `@@unique([authorName, movieId])`: нэг хүн нэг кинонд давхар review бичихийг database түвшинд хориглоно. Давхардвал 409.

## 5. API endpoint-ууд

| Method | URL | Үүрэг |
|---|---|---|
| GET | /genres | Genre жагсаалт |
| GET | /genres/:id | Нэг genre, киноны тоо |
| POST | /genres | Genre нэмэх |
| PATCH | /genres/:id | Genre засах |
| DELETE | /genres/:id | Genre устгах |
| GET | /directors | Director жагсаалт |
| GET | /directors/:id | Нэг director, киноны тоо |
| POST | /directors | Director нэмэх |
| PATCH | /directors/:id | Director засах |
| DELETE | /directors/:id | Director устгах |
| GET | /movies | Хайлт, filter, sort, pagination |
| GET | /movies/:id | Нэг кино, холбоос ба review count |
| POST | /movies | Кино нэмэх |
| PATCH | /movies/:id | Кино засах |
| DELETE | /movies/:id | Кино устгах |
| GET | /genres/:id/movies | Төрлөөр кино жагсаах |
| GET | /directors/:id/movies | Найруулагчаар кино жагсаах |
| GET | /movies/:id/reviews | Киноны review жагсаалт |
| POST | /movies/:id/reviews | Review нэмэх |
| PATCH | /reviews/:id | Review засах |
| DELETE | /reviews/:id | Review устгах |

## 6. GET /movies query параметр

Жишээ: `GET /movies?q=star&genreId=1&minYear=2000&isShowing=true&sort=year&order=asc&page=1&limit=10`

Дэмжих параметр: `q`, `genreId`, `directorId`, `hasDirector`, `minYear`, `maxYear`, `isShowing`, `sort`, `order`, `page`, `limit`. `sort`: title, year, durationMin, createdAt. `order`: asc/desc. `limit`: 1–50. Буруу утгад 400.

Жагсаалтын хариу:

```json
{
  "data": [],
  "meta": { "page": 1, "limit": 10, "total": 0, "pages": 0 }
}
```

`total` нь шүүлтүүр хэрэглэсний дараах нийт тоо.

## 7. Middleware
- `logger`: хүсэлт бүрийн method, URL, status code, хугацааг миллисекундээр хэвлэнэ.
- `validate`: POST/PATCH body-ийн зөвшөөрөгдөх талбар, төрөл, утгыг шалгана.
- `notFound`: бүртгэлгүй URL-д 404 JSON буцаана.
- `errorHandler`: Prisma-ийн P2002, P2003/P2014, P2025 зэрэг алдааг HTTP status болгох төвлөрсөн цэг.

## 8. Алдааны дүрэм
- URL-ийн ID эерэг бүхэл тоо биш бол 400.
- `rating` 1–5 бүхэл тоо; `year` 1900-аас ирэх он хүртэл; `durationMin` эерэг.
- Текст талбар хоосон/зөвхөн зай бол 400.
- Model-д байхгүй body талбар бол 400.
- Алдааны JSON: `{ "message": "...", "field": "rating" }`. `field` нь талбартай холбоотой алдаанд л байна.

## 9. Seed
`npm run seed` нь 5 genre, 6 director, 25 movie (3 нь найруулагчгүй), 60 review үүсгэнэ. Seed нь эхлээд одоогийн өгөгдлийг цэвэрлэдэг тул зөвхөн хөгжүүлэлтийн database дээр ажиллуулна. Дахин ажиллуулахад давхардлын алдаа үүсэхгүй.

## 10. Git

```bash
git init
git add .
git commit -m "chore: initialize movie api project"
```

Дараагийн ажил бүрийг утгатай жижиг commit болго. `.env` болон `node_modules`-ийг GitHub руу бүү оруул. `.env.example`-ийг оруулж болно.

## 11. Мэдэж байгаа хязгаарлалт
- Authentication/authorization энэ даалгаврын шаардлагад ороогүй.
- Production орчинд rate limit, logging service, automated test, deployment тохиргоо нэмэх шаардлагатай.
- Seed нь өгөгдлийг дахин үүсгэхийн тулд хүснэгтүүдийг цэвэрлэдэг.
