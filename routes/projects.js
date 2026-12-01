import { Router } from "express";
import { pick, parseId } from "../utils/helpers.js";

const router = Router();

const FIELDS = ["title", "description", "technologies", "url"];

let projects = [
  {
    id: 1,
    title: "პორტფოლიოს საიტი",
    description: "პირადი საიტი React-ზე, Users გვერდით და ძებნით.",
    technologies: ["React", "Vite", "CSS"],
    url: "https://github.com/LeriNiazashvili/oke",
  },
  {
    id: 2,
    title: "პირველი HTML/CSS გვერდი",
    description: "პირველი ვებ-გვერდი, შექმნილი სწავლის დასაწყისში.",
    technologies: ["HTML", "CSS", "JavaScript"],
    url: "https://github.com/LeriNiazashvili",
  },
];
let nextId = 3;

// READ: GET /projects: ყველა პროექტი (მასივი)
router.get("/", (req, res) => {
  res.status(200).json(projects);
});

// READ: GET /projects/:id: ერთი პროექტი
router.get("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "არასწორი ID" });

  const project = projects.find((p) => p.id === id);
  if (!project) return res.status(404).json({ error: "პროექტი ვერ მოიძებნა" });

  res.status(200).json(project);
});

// CREATE: POST /projects: ახალი პროექტის დამატება
router.post("/", (req, res) => {
  const data = pick(req.body, FIELDS);

  if (!data.title) {
    return res.status(400).json({ error: "title აუცილებელია" });
  }

  const project = { id: nextId++, ...data };
  projects.push(project);
  res.status(201).json(project);
});

// UPDATE: PUT /projects/:id: მთლიანი ჩანაწერის ჩანაცვლება
router.put("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "არასწორი ID" });

  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) return res.status(404).json({ error: "პროექტი ვერ მოიძებნა" });

  const data = pick(req.body, FIELDS);
  if (!data.title) {
    return res.status(400).json({ error: "PUT-ისთვის title აუცილებელია" });
  }

  projects[index] = { id, ...data };
  res.status(200).json(projects[index]);
});

// UPDATE: PATCH /projects/:id: მხოლოდ გამოგზავნილი ველების შეცვლა
router.patch("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "არასწორი ID" });

  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) return res.status(404).json({ error: "პროექტი ვერ მოიძებნა" });

  const data = pick(req.body, FIELDS);
  if (Object.keys(data).length === 0) {
    return res.status(400).json({ error: "გამოგზავნეთ შესაცვლელი ველი მაინც" });
  }
  if ("title" in data && !data.title) {
    return res.status(400).json({ error: "title ცარიელი ვერ იქნება" });
  }

  projects[index] = { ...projects[index], ...data };
  res.status(200).json(projects[index]);
});

// DELETE: DELETE /projects/:id: პროექტის წაშლა
router.delete("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "არასწორი ID" });

  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) return res.status(404).json({ error: "პროექტი ვერ მოიძებნა" });

  const [deleted] = projects.splice(index, 1);
  res.status(200).json({ message: "პროექტი წაიშალა", deleted });
});

export default router;
