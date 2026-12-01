import { Router } from "express";
import { pick, parseId } from "../utils/helpers.js";

const router = Router();

// მესამე რესურსი (ჩემი არჩევანი): დავალებები (to-do სია)
const FIELDS = ["title", "done", "priority"];
const PRIORITIES = ["low", "medium", "high"];

let tasks = [
  { id: 1, title: "Express-ის CRUD დავალების ჩაბარება", done: false, priority: "high" },
  { id: 2, title: "GitHub-ზე ატვირთვა", done: false, priority: "medium" },
];
let nextId = 3;

// ამოწმებს done და priority ველების ტიპს. აბრუნებს შეცდომის ტექსტს ან null-ს
function validate(data) {
  if ("done" in data && typeof data.done !== "boolean") {
    return "done უნდა იყოს true ან false";
  }
  if ("priority" in data && !PRIORITIES.includes(data.priority)) {
    return "priority უნდა იყოს: low, medium ან high";
  }
  return null;
}

// READ: GET /tasks: ყველა დავალება. ფილტრი: /tasks?done=true
router.get("/", (req, res) => {
  let result = tasks;
  if (req.query.done === "true") result = tasks.filter((t) => t.done);
  if (req.query.done === "false") result = tasks.filter((t) => !t.done);
  res.status(200).json(result);
});

// READ: GET /tasks/:id: ერთი დავალება
router.get("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "არასწორი ID" });

  const task = tasks.find((t) => t.id === id);
  if (!task) return res.status(404).json({ error: "დავალება ვერ მოიძებნა" });

  res.status(200).json(task);
});

// CREATE: POST /tasks: ახალი დავალების დამატება
router.post("/", (req, res) => {
  const data = pick(req.body, FIELDS);

  if (!data.title) {
    return res.status(400).json({ error: "title აუცილებელია" });
  }
  const problem = validate(data);
  if (problem) return res.status(400).json({ error: problem });

  const task = { id: nextId++, done: false, priority: "medium", ...data };
  tasks.push(task);
  res.status(201).json(task);
});

// UPDATE: PUT /tasks/:id: მთლიანი ჩანაწერის ჩანაცვლება
router.put("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "არასწორი ID" });

  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return res.status(404).json({ error: "დავალება ვერ მოიძებნა" });

  const data = pick(req.body, FIELDS);
  if (!data.title) {
    return res.status(400).json({ error: "PUT-ისთვის title აუცილებელია" });
  }
  const problem = validate(data);
  if (problem) return res.status(400).json({ error: problem });

  tasks[index] = { id, done: false, priority: "medium", ...data };
  res.status(200).json(tasks[index]);
});

// UPDATE: PATCH /tasks/:id: მხოლოდ გამოგზავნილი ველების შეცვლა
router.patch("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "არასწორი ID" });

  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return res.status(404).json({ error: "დავალება ვერ მოიძებნა" });

  const data = pick(req.body, FIELDS);
  if (Object.keys(data).length === 0) {
    return res.status(400).json({ error: "გამოგზავნეთ შესაცვლელი ველი მაინც" });
  }
  if ("title" in data && !data.title) {
    return res.status(400).json({ error: "title ცარიელი ვერ იქნება" });
  }
  const problem = validate(data);
  if (problem) return res.status(400).json({ error: problem });

  tasks[index] = { ...tasks[index], ...data };
  res.status(200).json(tasks[index]);
});

// DELETE: DELETE /tasks/:id: დავალების წაშლა
router.delete("/:id", (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "არასწორი ID" });

  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return res.status(404).json({ error: "დავალება ვერ მოიძებნა" });

  const [deleted] = tasks.splice(index, 1);
  res.status(200).json({ message: "დავალება წაიშალა", deleted });
});

export default router;
