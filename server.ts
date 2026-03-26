import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import Database from "better-sqlite3";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const JWT_SECRET = process.env.JWT_SECRET || "skillhub-secret-key-123";
const db = new Database("skillhub.db");

// Initialize Database Tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    uid TEXT PRIMARY KEY,
    email TEXT UNIQUE,
    password TEXT,
    displayName TEXT,
    role TEXT,
    skills TEXT,
    bio TEXT,
    createdAt INTEGER
  );

  CREATE TABLE IF NOT EXISTS tasks (
    id TEXT PRIMARY KEY,
    title TEXT,
    description TEXT,
    requiredSkills TEXT,
    postedBy TEXT,
    postedByName TEXT,
    status TEXT,
    createdAt INTEGER,
    category TEXT,
    reward TEXT,
    FOREIGN KEY(postedBy) REFERENCES users(uid)
  );

  CREATE TABLE IF NOT EXISTS applications (
    id TEXT PRIMARY KEY,
    taskId TEXT,
    applicantId TEXT,
    applicantName TEXT,
    status TEXT,
    appliedAt INTEGER,
    message TEXT,
    FOREIGN KEY(taskId) REFERENCES tasks(id),
    FOREIGN KEY(applicantId) REFERENCES users(uid)
  );
`);

async function startServer() {
  const app = express();
  app.use(express.json());
  const PORT = 3000;

  // Auth Middleware
  const authenticate = (req: any, res: any, next: any) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "Unauthorized" });
    try {
      req.user = jwt.verify(token, JWT_SECRET);
      next();
    } catch (err) {
      res.status(401).json({ error: "Invalid token" });
    }
  };

  // Auth Routes
  app.post("/api/auth/register", async (req, res) => {
    const { email, password, displayName, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const uid = Math.random().toString(36).substring(2, 15);
    
    try {
      db.prepare("INSERT INTO users (uid, email, password, displayName, role, skills, bio, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
        .run(uid, email, hashedPassword, displayName, role, "[]", "", Date.now());
      
      const token = jwt.sign({ uid, email, role, displayName }, JWT_SECRET);
      res.json({ token, user: { uid, email, displayName, role, skills: [], bio: "" } });
    } catch (err) {
      res.status(400).json({ error: "Email already exists" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body;
    const user: any = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
    
    if (user && await bcrypt.compare(password, user.password)) {
      const token = jwt.sign({ uid: user.uid, email: user.email, role: user.role, displayName: user.displayName }, JWT_SECRET);
      res.json({ 
        token, 
        user: { 
          uid: user.uid, 
          email: user.email, 
          displayName: user.displayName, 
          role: user.role, 
          skills: JSON.parse(user.skills), 
          bio: user.bio 
        } 
      });
    } else {
      res.status(401).json({ error: "Invalid credentials" });
    }
  });

  // Task Routes
  app.get("/api/tasks", (req, res) => {
    const tasks = db.prepare("SELECT * FROM tasks ORDER BY createdAt DESC").all();
    res.json(tasks.map((t: any) => ({ ...t, requiredSkills: JSON.parse(t.requiredSkills) })));
  });

  app.get("/api/tasks/:id", (req, res) => {
    const task: any = db.prepare("SELECT * FROM tasks WHERE id = ?").get(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json({ ...task, requiredSkills: JSON.parse(task.requiredSkills) });
  });

  app.post("/api/tasks", authenticate, (req: any, res) => {
    if (req.user.role !== 'manager') return res.status(403).json({ error: "Only managers can post tasks" });
    
    const { title, description, requiredSkills, category, reward } = req.body;
    const id = Math.random().toString(36).substring(2, 15);
    
    db.prepare("INSERT INTO tasks (id, title, description, requiredSkills, postedBy, postedByName, status, createdAt, category, reward) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .run(id, title, description, JSON.stringify(requiredSkills), req.user.uid, req.user.displayName, 'open', Date.now(), category, reward);
    
    res.json({ id, title, status: 'open' });
  });

  // Application Routes
  app.post("/api/tasks/:id/apply", authenticate, (req: any, res) => {
    const { message } = req.body;
    const id = Math.random().toString(36).substring(2, 15);
    
    db.prepare("INSERT INTO applications (id, taskId, applicantId, applicantName, status, appliedAt, message) VALUES (?, ?, ?, ?, ?, ?, ?)")
      .run(id, req.params.id, req.user.uid, req.user.displayName, 'pending', Date.now(), message);
    
    res.json({ id, status: 'pending' });
  });

  // User Profile Routes
  app.get("/api/profile", authenticate, (req: any, res) => {
    const user: any = db.prepare("SELECT * FROM users WHERE uid = ?").get(req.user.uid);
    res.json({ 
      ...user, 
      skills: JSON.parse(user.skills),
      password: undefined 
    });
  });

  app.put("/api/profile", authenticate, (req: any, res) => {
    const { bio, skills } = req.body;
    db.prepare("UPDATE users SET bio = ?, skills = ? WHERE uid = ?")
      .run(bio, JSON.stringify(skills), req.user.uid);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

