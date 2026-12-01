import express from "express";
import usersRouter from "./routes/users.js";
import projectsRouter from "./routes/projects.js";
import tasksRouter from "./routes/tasks.js";

const app = express();
const PORT = process.env.PORT || 3000;

// JSON სხეულის წაკითხვა (POST, PUT და PATCH მოთხოვნებისთვის)
app.use(express.json());

// მთავარი გვერდი: არსებული რესურსების ჩამონათვალი
app.get("/", (req, res) => {
  res.json({
    message: "Express CRUD API მუშაობს",
    resources: ["/users", "/projects", "/tasks"],
  });
});

app.use("/users", usersRouter);
app.use("/projects", projectsRouter);
app.use("/tasks", tasksRouter);

// 404: ამ მისამართზე მარშრუტი არ არსებობს
app.use((req, res) => {
  res.status(404).json({ error: "მარშრუტი ვერ მოიძებნა", path: req.originalUrl });
});

// შეცდომების ერთიანი დამმუშავებელი
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "არასწორი JSON ფორმატი" });
  }
  console.error(err);
  res.status(500).json({ error: "სერვერის შიდა შეცდომა" });
});

app.listen(PORT, () => {
  console.log(`სერვერი გაშვებულია: http://localhost:${PORT}`);
});
