# Express CRUD API

Express.js ბექენდი სამი რესურსით. თითოეულ რესურსს აქვს სრული CRUD:
წაკითხვა (GET), დამატება (POST), რედაქტირება (PUT / PATCH) და წაშლა (DELETE).

მონაცემები ინახება მეხსიერებაში (მასივებში). სერვერის გადატვირთვისას ისინი საწყის მდგომარეობას უბრუნდება.
მონაცემთა ბაზით (MongoDB) ვერსია ცალკე რეპოზიტორიაშია.

## გაშვება

```bash
npm install
npm start
```

სერვერი გაიშვება მისამართზე `http://localhost:3000`. ტესტირებისთვის გამოიყენეთ Thunder Client (VS Code) ან Postman.

## მარშრუტები

| მოქმედება | მეთოდი | მისამართი | სტატუსი |
|---|---|---|---|
| ყველას წაკითხვა | GET | `/users`, `/projects`, `/tasks` | 200 |
| ერთის წაკითხვა | GET | `/users/:id` | 200 / 404 |
| დამატება | POST | `/users` | 201 / 400 / 409 |
| მთლიანად ჩანაცვლება | PUT | `/users/:id` | 200 / 400 / 404 |
| ნაწილობრივი შეცვლა | PATCH | `/users/:id` | 200 / 400 / 404 |
| წაშლა | DELETE | `/users/:id` | 200 / 404 |

იგივე მარშრუტებია `/projects` და `/tasks`-ზე. დამატებით: `GET /tasks?done=true` აბრუნებს მხოლოდ შესრულებულ დავალებებს.

## რესურსები და ველები

- **users**: `name` (სავალდებულო), `email` (სავალდებულო, უნიკალური), `github`, `role`, `skills[]`
- **projects**: `title` (სავალდებულო), `description`, `technologies[]`, `url`
- **tasks**: `title` (სავალდებულო), `done` (true/false), `priority` (`low` / `medium` / `high`)

## PUT და PATCH

- **PUT** ცვლის ჩანაწერს მთლიანად: სავალდებულო ველები აუცილებლად უნდა გაიგზავნოს, გამოუგზავნელი ველები იშლება.
- **PATCH** ცვლის მხოლოდ იმ ველებს, რომლებიც გაიგზავნა, დანარჩენი უცვლელი რჩება.

## მაგალითები (Thunder Client / curl)

```bash
# დამატება
curl -X POST http://localhost:3000/users -H "Content-Type: application/json" \
  -d '{"name":"ნინო","email":"nino@example.com"}'

# წაკითხვა
curl http://localhost:3000/users

# PATCH: მხოლოდ role-ის შეცვლა
curl -X PATCH http://localhost:3000/users/1 -H "Content-Type: application/json" \
  -d '{"role":"Backend დეველოპერი"}'

# წაშლა
curl -X DELETE http://localhost:3000/users/1
```

## სტატუს კოდები

| კოდი | როდის |
|---|---|
| 200 | წარმატებული წაკითხვა, რედაქტირება, წაშლა |
| 201 | წარმატებით შეიქმნა (POST) |
| 400 | არასწორი ID, არასწორი JSON ან აკლია სავალდებულო ველი |
| 404 | ჩანაწერი ან მარშრუტი ვერ მოიძებნა |
| 409 | email უკვე არსებობს |
| 500 | სერვერის შიდა შეცდომა |
