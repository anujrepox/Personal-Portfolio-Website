import { GoogleGenAI } from "@google/genai";
import { db } from "./db.js";

let aiClient: GoogleGenAI | null = null;

function getAIClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return aiClient;
}

export async function askPortfolioAssistant(question: string, history: Array<{ role: 'user' | 'assistant'; content: string }> = []): Promise<string> {
  const profile = db.getProfile();
  const projects = db.getProjects();
  const skills = db.getSkills();
  const { experience } = db.getExperience();

  const portfolioContext = `
Developer: ${profile.name}
Title: ${profile.title}
Headline: ${profile.headline}
Bio: ${profile.bio}
Location: ${profile.location}
Availability: ${profile.availability}
Key Stats: ${profile.yearsExperience} years experience, ${profile.productionDeploys} production deployments, ${profile.globalUsersServed} users reached.

Featured Projects:
${projects.map(p => `- **${p.title}** (${p.category}): ${p.summary}
  Tech Stack: ${p.techStack.join(', ')}
  Key Architecture: ${p.architecture.summary} (DB: ${p.architecture.database}, Backend: ${p.architecture.backend})
  Metrics: ${p.metrics.map(m => `${m.label}: ${m.value}`).join(' | ')}
  Highlights: ${p.highlights.join('; ')}`).join('\n\n')}

Top Skills:
${skills.map(s => `- ${s.name} (${s.category}, ${s.experienceYears}y exp, ${s.level}% proficiency): ${s.description}`).join('\n')}

Career Experience:
${experience.map(e => `- ${e.role} at ${e.company} (${e.period}): ${e.description} Key achievements: ${e.achievements.join(' ')}`).join('\n')}
`;

  const ai = getAIClient();

  if (!ai) {
    // Graceful offline knowledge-base fallback response if key is not active
    const qLower = question.toLowerCase();
    if (qLower.includes('experience') || qLower.includes('work') || qLower.includes('background')) {
      return `${profile.name} is a ${profile.title} with over ${profile.yearsExperience} years of experience building high-scale distributed systems and web applications. Most recently at Apex Cloud Technologies, they engineered data ingestion pipelines in Node.js and PostgreSQL reducing latency by 45% for 40,000+ engineers.`;
    }
    if (qLower.includes('database') || qLower.includes('sql') || qLower.includes('postgres') || qLower.includes('mongo') || qLower.includes('redis')) {
      return `${profile.name} has deep database expertise across PostgreSQL (TimescaleDB, pgvector, BRIN indexing, table partitioning), Redis (caching, bloom filters, redlock), MongoDB, and MySQL. In the CloudPulse APM project, they optimized PostgreSQL queries from 840ms to 38ms p95.`;
    }
    if (qLower.includes('project') || qLower.includes('cloudpulse') || qLower.includes('neuralflow') || qLower.includes('hyperstore')) {
      return `Key projects include: 1) **CloudPulse APM** (distributed tracing handling 45k req/s with PostgreSQL & Redis), 2) **NeuralFlow Studio** (collaborative agentic AI workspace with streaming tokens & pgvector), and 3) **HyperStore** (event-driven e-commerce engine with ACID row-level locking handling 10k checkout/s).`;
    }
    if (qLower.includes('hire') || qLower.includes('contact') || qLower.includes('available') || qLower.includes('email')) {
      return `${profile.name} is currently **${profile.availability}**! You can reach them directly via the contact form on this portfolio or at **${profile.email}**.`;
    }
    return `Hello! I am ${profile.name}'s AI Portfolio Assistant. I can tell you all about their full-stack engineering background, architectural decisions across PostgreSQL/Redis/Node.js/React projects, or generate tailored summaries for your hiring criteria. What would you like to know?`;
  }

  try {
    const formattedHistory = history.map(h => `${h.role === 'user' ? 'User' : 'Assistant'}: ${h.content}`).join('\n');
    
    const prompt = `
System Context:
You are the AI Portfolio Assistant for ${profile.name}, a ${profile.title}.
Your job is to answer questions from recruiters, hiring managers, and engineers accurately and professionally using the developer's portfolio context provided below.
Be concise, articulate, and highlight specific technical metrics and architectural choices when relevant.

Developer Context:
${portfolioContext}

Conversation History:
${formattedHistory}

User Query: ${question}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are an intelligent, articulate technical assistant representing a Senior Full-Stack Software Engineer. Answer questions about the candidate's skills, projects, architecture, and background. Keep responses well-structured and concise with markdown.",
        temperature: 0.7,
      }
    });

    return response.text || "I'm ready to answer any questions about the projects and skills.";
  } catch (error) {
    console.error("Gemini API error in askPortfolioAssistant:", error);
    return `${profile.name} is a ${profile.title} specialized in Node.js, Express, TypeScript, PostgreSQL, Redis, and React. Feel free to explore the interactive project case studies or message them directly via the contact form!`;
  }
}
