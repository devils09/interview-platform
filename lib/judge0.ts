const JUDGE0_API_URL = process.env.JUDGE0_API_URL || 'https://judge0-ce.p.rapidapi.com'
const JUDGE0_API_KEY = process.env.JUDGE0_API_KEY

export interface CodeSubmission {
  source_code: string
  language_id: number
  stdin?: string
  expected_output?: string
}

export interface CodeResult {
  stdout?: string
  stderr?: string
  compile_output?: string
  status: {
    id: number
    description: string
  }
  time?: string
  memory?: number
}

const languageMap: Record<string, number> = {
  javascript: 63,
  typescript: 74,
  python: 71,
  java: 62,
  cpp: 54,
  c: 50,
  go: 60,
  rust: 73,
  ruby: 72,
  php: 68,
  swift: 83,
  kotlin: 78,
  scala: 82,
  csharp: 51,
}

export function getLanguageId(language: string): number {
  return languageMap[language.toLowerCase()] || 63 // Default to JavaScript
}

export async function submitCode(submission: CodeSubmission): Promise<string> {
  const response = await fetch(`${JUDGE0_API_URL}/submissions?base64_encoded=false`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-RapidAPI-Key': JUDGE0_API_KEY || '',
      'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com',
    },
    body: JSON.stringify(submission),
  })

  if (!response.ok) {
    throw new Error(`Failed to submit code: ${response.statusText}`)
  }

  const data = await response.json()
  return data.token
}

export async function getResult(token: string): Promise<CodeResult> {
  const response = await fetch(`${JUDGE0_API_URL}/submissions/${token}`, {
    method: 'GET',
    headers: {
      'X-RapidAPI-Key': JUDGE0_API_KEY || '',
      'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com',
    },
  })

  if (!response.ok) {
    throw new Error(`Failed to get result: ${response.statusText}`)
  }

  return await response.json()
}

export async function executeCode(
  sourceCode: string,
  language: string,
  stdin?: string
): Promise<CodeResult> {
  const languageId = getLanguageId(language)
  const token = await submitCode({
    source_code: sourceCode,
    language_id: languageId,
    stdin,
  })

  // Poll for result
  let attempts = 0
  const maxAttempts = 30

  while (attempts < maxAttempts) {
    const result = await getResult(token)

    if (result.status.id > 2) {
      // Processing complete
      return result
    }

    await new Promise((resolve) => setTimeout(resolve, 500))
    attempts++
  }

  throw new Error('Code execution timed out')
}
