import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { db } from "./server/db.js";
import { askPortfolioAssistant } from "./server/gemini.js";

const app = express();
const PORT = 3000;

app.use(express.json());

// API Routes FIRST

// 1. Health check
app.get("/api/health", (_req: Request, res: Response) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    dbRecords: {
      projects: db.getProjects().length,
      skills: db.getSkills().length,
      messages: db.getMessages().length
    }
  });
});

// 2. Profile
app.get("/api/profile", (_req: Request, res: Response) => {
  try {
    const profile = db.getProfile();
    res.json(profile);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch profile" });
  }
});

app.put("/api/profile", (req: Request, res: Response) => {
  try {
    const updated = db.updateProfile(req.body);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: "Failed to update profile" });
  }
});

// 3. Projects (Full CRUD)
app.get("/api/projects", (req: Request, res: Response) => {
  try {
    const { category, tag, search } = req.query;
    const projects = db.getProjects({
      category: typeof category === 'string' ? category : undefined,
      tag: typeof tag === 'string' ? tag : undefined,
      search: typeof search === 'string' ? search : undefined
    });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch projects" });
  }
});

app.get("/api/projects/:id", (req: Request, res: Response) => {
  try {
    const project = db.getProjectById(req.params.id);
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch project" });
  }
});

app.post("/api/projects", (req: Request, res: Response) => {
  try {
    const { title, summary, description, category, tags, techStack, highlights, metrics, architecture, githubUrl, liveDemoUrl, imageUrl, status } = req.body;
    
    if (!title || !summary || !category) {
      return res.status(400).json({ error: "Title, summary, and category are required" });
    }

    const newProject = db.createProject({
      title,
      slug: req.body.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      summary,
      description: description || summary,
      category,
      tags: Array.isArray(tags) ? tags : ["Full-Stack"],
      techStack: Array.isArray(techStack) ? techStack : ["Node.js", "React"],
      highlights: Array.isArray(highlights) ? highlights : [],
      metrics: Array.isArray(metrics) ? metrics : [],
      architecture: architecture || {
        summary: "Modern full-stack architecture with Express API backend and PostgreSQL persistence.",
        database: "PostgreSQL",
        backend: "Node.js / Express",
        frontend: "React SPA",
        diagramSteps: ["Client → Express API → Database"]
      },
      githubUrl: githubUrl || "https://github.com",
      liveDemoUrl,
      demoType: req.body.demoType || "interactive",
      imageUrl: imageUrl || "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
      stars: 0,
      featured: Boolean(req.body.featured),
      status: status || "Production",
      date: req.body.date || "2025"
    });

    res.status(201).json(newProject);
  } catch (error) {
    res.status(500).json({ error: "Failed to create project" });
  }
});

app.put("/api/projects/:id", (req: Request, res: Response) => {
  try {
    const updated = db.updateProject(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: "Project not found" });
    }
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: "Failed to update project" });
  }
});

app.delete("/api/projects/:id", (req: Request, res: Response) => {
  try {
    const success = db.deleteProject(req.params.id);
    if (!success) {
      return res.status(404).json({ error: "Project not found" });
    }
    res.json({ message: "Project deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete project" });
  }
});

app.post("/api/projects/:id/like", (req: Request, res: Response) => {
  try {
    const updated = db.likeProject(req.params.id);
    if (!updated) {
      return res.status(404).json({ error: "Project not found" });
    }
    res.json({ stars: updated.stars });
  } catch (error) {
    res.status(500).json({ error: "Failed to like project" });
  }
});

// 4. Skills
app.get("/api/skills", (_req: Request, res: Response) => {
  try {
    const skills = db.getSkills();
    res.json(skills);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch skills" });
  }
});

// 5. Experience & Education
app.get("/api/experience", (_req: Request, res: Response) => {
  try {
    const exp = db.getExperience();
    res.json(exp);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch experience" });
  }
});

// 6. Deployment Guides
app.get("/api/deployment-guides", (_req: Request, res: Response) => {
  try {
    const guides = db.getDeploymentGuides();
    res.json(guides);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch deployment guides" });
  }
});

// 7. Contact Messages
app.post("/api/contact", (req: Request, res: Response) => {
  try {
    const { name, email, subject, message } = req.body;
    
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required fields" });
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: "Please enter a valid email address" });
    }

    const saved = db.saveMessage({
      name: name.trim(),
      email: email.trim(),
      subject: (subject || "General Inquiry").trim(),
      message: message.trim()
    });

    res.status(201).json({
      success: true,
      message: "Message received successfully! I will get back to you within 24 hours.",
      savedMessage: saved
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to process contact message" });
  }
});

app.get("/api/contact/messages", (_req: Request, res: Response) => {
  try {
    const messages = db.getMessages();
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

app.delete("/api/contact/messages/:id", (req: Request, res: Response) => {
  try {
    const success = db.deleteMessage(req.params.id);
    if (!success) {
      return res.status(404).json({ error: "Message not found" });
    }
    res.json({ message: "Message deleted" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete message" });
  }
});

// 8. AI Portfolio Assistant
app.post("/api/ai/ask", async (req: Request, res: Response) => {
  try {
    const { question, history } = req.body;
    if (!question || typeof question !== "string") {
      return res.status(400).json({ error: "Question is required" });
    }

    const answer = await askPortfolioAssistant(question, history || []);
    res.json({ answer });
  } catch (error) {
    console.error("AI Assistant error:", error);
    res.status(500).json({ error: "Failed to generate AI response" });
  }
});

// 9. Reset sample data endpoint
app.post("/api/reset-data", (_req: Request, res: Response) => {
  try {
    db.resetToSampleData();
    res.json({ message: "Database reset to rich sample data successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to reset data" });
  }
});

// Vite Middleware Setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 DevFolio Full-Stack Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
