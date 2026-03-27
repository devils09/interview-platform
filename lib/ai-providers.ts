import OpenAI from 'openai'

export const openai = new OpenAI({
  baseURL: process.env.OPENROUTER_BASE_URL || 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
  defaultHeaders: {
    'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    'X-Title': 'InterviewPlatform',
  },
})

export async function generateQuestions({
  department,
  role,
  experience,
  count = 5,
}: {
  department: string
  role: string
  experience: string
  count?: number
}) {
  const prompt = `Generate ${count} interview questions for a ${role} position in the ${department} department. 
  The candidate has ${experience} years of experience.
  
  Return the response in JSON format:
  {
    "questions": [
      {
        "text": "Question text here",
        "type": "technical|behavioral|situational",
        "difficulty": "easy|medium|hard"
      }
    ]
  }`

  const response = await openai.chat.completions.create({
    model: 'anthropic/claude-3.5-sonnet',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.7,
    max_tokens: 2000,
  })

  const content = response.choices[0]?.message?.content
  if (!content) throw new Error('No response from AI')

  try {
    return JSON.parse(content)
  } catch {
    // If JSON parsing fails, try to extract JSON from the response
    const jsonMatch = content.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }
    throw new Error('Failed to parse AI response')
  }
}

export async function evaluateAnswer({
  question,
  answer,
  criteria,
}: {
  question: string
  answer: string
  criteria: string[]
}) {
  const prompt = `Evaluate the following interview answer.
  
  Question: ${question}
  Answer: ${answer}
  
  Evaluation criteria: ${criteria.join(', ')}
  
  Return the response in JSON format:
  {
    "score": 0-100,
    "feedback": "Detailed feedback here",
    "strengths": ["strength1", "strength2"],
    "improvements": ["improvement1", "improvement2"]
  }`

  const response = await openai.chat.completions.create({
    model: 'anthropic/claude-3.5-sonnet',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.3,
    max_tokens: 1500,
  })

  const content = response.choices[0]?.message?.content
  if (!content) throw new Error('No response from AI')

  try {
    return JSON.parse(content)
  } catch {
    const jsonMatch = content.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }
    throw new Error('Failed to parse AI response')
  }
}

export async function reviewCode({
  code,
  language,
  requirements,
}: {
  code: string
  language: string
  requirements: string[]
}) {
  const prompt = `Review the following ${language} code.
  
  Code:
  \`\`\`${language}
  ${code}
  \`\`\`
  
  Requirements: ${requirements.join(', ')}
  
  Return the response in JSON format:
  {
    "score": 0-100,
    "feedback": "Overall feedback",
    "issues": [{"line": 1, "description": "Issue description", "severity": "low|medium|high"}],
    "suggestions": ["suggestion1", "suggestion2"],
    "bestPractices": ["practice1", "practice2"]
  }`

  const response = await openai.chat.completions.create({
    model: 'anthropic/claude-3.5-sonnet',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.3,
    max_tokens: 2000,
  })

  const content = response.choices[0]?.message?.content
  if (!content) throw new Error('No response from AI')

  try {
    return JSON.parse(content)
  } catch {
    const jsonMatch = content.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }
    throw new Error('Failed to parse AI response')
  }
}
