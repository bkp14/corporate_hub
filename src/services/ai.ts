import { GoogleGenAI, Type } from "@google/genai";
import { Task, UserProfile } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getRecommendedTasks(user: UserProfile, tasks: Task[]) {
  if (!user.skills.length || !tasks.length) return [];

  const prompt = `
    As an AI matching assistant for a Corporate Skill & Task Exchange Hub, 
    recommend the top 3 tasks for the user based on their skills and task requirements.
    
    User Skills: ${user.skills.join(", ")}
    User Bio: ${user.bio}
    
    Available Tasks:
    ${tasks.map(t => `- ID: ${t.id}, Title: ${t.title}, Description: ${t.description}, Required Skills: ${t.requiredSkills.join(", ")}`).join("\n")}
    
    Return only the IDs of the top 3 recommended tasks in order of relevance.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING,
            description: "The ID of the recommended task"
          }
        }
      }
    });

    const recommendedIds = JSON.parse(response.text || "[]");
    return tasks.filter(t => recommendedIds.includes(t.id));
  } catch (error) {
    console.error("AI Matching Error:", error);
    return [];
  }
}

export async function getSkillSuggestions(taskDescription: string) {
  const prompt = `
    Based on the following task description, suggest 3-5 relevant skill tags.
    Task: ${taskDescription}
    
    Return the tags as a JSON array of strings.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING
          }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("AI Skill Suggestion Error:", error);
    return [];
  }
}
