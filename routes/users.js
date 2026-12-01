import { Router } from "express";
import { pick, parseId } from "../utils/helpers.js";

const router = Router();

// დაშვებული ველები
const FIELDS = ["name", "email", "github", "role", "skills"];

// მონაცემები ინახება მეხსიერებაში (სერვერის გადატვირთვისას საწყის მდგომარეობას უბრუნდება)
let users = [
  {
    id: 1,
    name: "ლერი ნიაზაშვილი",
    email: "leriniaza17@gmail.com",
    github: "LeriNiazashvili",
    role: "Frontend / Backend დეველოპერი (დამწყები)",
    skills: ["HTML", "CSS", "JavaScript", "React", "Express"],
  },
];
let nextId = 2;

// READ: GET /users: ყველა მომხმარებელი
router.get("/", (req, res) => {
  res.status(200).json(users);
});

// READ: GET /users/:id: ერთი მომხმარებელი
router.get("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "არასწორი ID" });

  const user = users.find((u) => u.id === id);
  if (!user) return res.status(404).json({ error: "მომხმარებელი ვერ მოიძებნა" });

  res.status(200).json(user);
});

// CREATE: POST /users: ახალი მომხმარებლის დამატება
router.post("/", (req, res) => {
  const data = pick(req.body, FIELDS);

  if (!data.name || !data.email) {
    return res.status(400).json({ error: "name და email აუცილებელია" });
  }
  if (users.some((u) => u.email === data.email)) {
    return res.status(409).json({ error: "ასეთი email უკვე არსებობს" });
  }

  const user = { id: nextId++, ...data };
  users.push(user);
  res.status(201).json(user);
});

// UPDATE: PUT /users/:id: მთლიანი ჩანაწერის ჩანაცვლება
router.put("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "არასწორი ID" });

  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return res.status(404).json({ error: "მომხმარებელი ვერ მოიძებნა" });

  const data = pick(req.body, FIELDS);
  if (!data.name || !data.email) {
    return res.status(400).json({ error: "PUT-ისთვის name და email აუცილებელია" });
  }
  if (users.some((u) => u.email === data.email && u.id !== id)) {
    return res.status(409).json({ error: "ასეთი email უკვე არსებობს" });
  }

  users[index] = { id, ...data }; // ძველი ველები იცვლება მთლიანად
  res.status(200).json(users[index]);
});

// UPDATE: PATCH /users/:id: მხოლოდ გამოგზავნილი ველების შეცვლა
router.patch("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "არასწორი ID" });

  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return res.status(404).json({ error: "მომხმარებელი ვერ მოიძებნა" });

  const data = pick(req.body, FIELDS);
  if (Object.keys(data).length === 0) {
    return res.status(400).json({ error: "გამოგზავნეთ შესაცვლელი ველი მაინც" });
  }
  if (("name" in data && !data.name) || ("email" in data && !data.email)) {
    return res.status(400).json({ error: "name და email ცარიელი ვერ იქნება" });
  }
  if (data.email && users.some((u) => u.email === data.email && u.id !== id)) {
    return res.status(409).json({ error: "ასეთი email უკვე არსებობს" });
  }

  users[index] = { ...users[index], ...data }; // ძველი ველები რჩება
  res.status(200).json(users[index]);
});

// DELETE: DELETE /users/:id: მომხმარებლის წაშლა
router.delete("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "არასწორი ID" });

  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return res.status(404).json({ error: "მომხმარებელი ვერ მოიძებნა" });

  const [deleted] = users.splice(index, 1);
  res.status(200).json({ message: "მომხმარებელი წაიშალა", deleted });
});

export default router;
