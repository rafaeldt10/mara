import { promises as fs } from "fs";
import path from "path";
import { Analysis } from "@/types";

const DB_PATH = path.join(process.cwd(), "data", "analyses.json");

async function ensureDbExists(): Promise<void> {
  try {
    await fs.access(DB_PATH);
  } catch {
    await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
    await fs.writeFile(DB_PATH, JSON.stringify([], null, 2));
  }
}

export async function getAllAnalyses(): Promise<Analysis[]> {
  await ensureDbExists();
  const data = await fs.readFile(DB_PATH, "utf-8");
  const analyses: Analysis[] = JSON.parse(data);
  return analyses.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getAnalysis(id: string): Promise<Analysis | null> {
  const analyses = await getAllAnalyses();
  return analyses.find((a) => a.id === id) || null;
}

export async function saveAnalysis(analysis: Analysis): Promise<Analysis> {
  await ensureDbExists();
  const analyses = await getAllAnalyses();
  analyses.push(analysis);
  await fs.writeFile(DB_PATH, JSON.stringify(analyses, null, 2));
  return analysis;
}

export async function deleteAnalysis(id: string): Promise<boolean> {
  await ensureDbExists();
  const analyses = await getAllAnalyses();
  const filtered = analyses.filter((a) => a.id !== id);
  if (filtered.length === analyses.length) return false;
  await fs.writeFile(DB_PATH, JSON.stringify(filtered, null, 2));
  return true;
}
