import { readFile } from 'node:fs/promises'
import path from 'node:path'

export async function readJsonFile<T = unknown>(filePath: string): Promise<T> {
  try {
    const absolutePath = path.resolve(process.cwd(), filePath)

    const fileContent = await readFile(absolutePath, 'utf-8')

    return JSON.parse(fileContent) as T
  } catch (error) {
    throw new Error(`Failed to read JSON file at path: ${filePath}`, {
      cause: error,
    })
  }
}
