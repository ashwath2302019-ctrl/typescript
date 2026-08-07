export interface InternFormState {
  name: string
  role: string
  score: number
}

export interface PreparedInternRequest {
  url: string
  options: {
    method: 'POST'
    headers: {
      'Content-Type': 'application/json'
    }
    body: string
  }
}

export function prepareInternRequest(
  data: InternFormState
): PreparedInternRequest {
  const trimmedName = data.name.trim()
  const trimmedRole = data.role.trim()

  if (trimmedName === '') {
    throw new Error('Name is required')
  }

  if (trimmedRole === '') {
    throw new Error('Role is required')
  }

  if (data.score < 0 || data.score > 100) {
    throw new Error('Score must be 0–100')
  }

  const payload: InternFormState = {
    name: trimmedName,
    role: trimmedRole,
    score: data.score,
  }

  return {
    url: '/api/interns',
    options: {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    },
  }
}

export type FetchFunction = (
  input: string,
  init?: RequestInit
) => Promise<Response>

export async function saveIntern(
  request: PreparedInternRequest,
  fetchImplementation: FetchFunction
): Promise<void> {
  const response = await fetchImplementation(
    request.url,
    request.options
  )

  if (!response.ok) {
    throw new Error('Failed to save intern')
  }
}