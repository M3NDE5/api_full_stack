const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/empleados'

async function parseResponse(response) {
  if (!response.ok) {
    let message = 'No se pudo completar la solicitud.'

    try {
      const data = await response.json()
      if (typeof data === 'string') {
        message = data
      } else if (data?.detail) {
        message = data.detail
      } else if (data && typeof data === 'object') {
        message = Object.entries(data)
          .map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : value}`)
          .join(' | ')
      }
    } catch {
      message = await response.text()
    }

    throw new Error(message || `HTTP ${response.status}`)
  }

  return response.status === 204 ? null : response.json()
}

export async function listEmployees(search = '') {
  const query = search.trim() ? `?search=${encodeURIComponent(search.trim())}` : ''
  const response = await fetch(`${API_URL}/${query}`)
  return parseResponse(response)
}

export async function createEmployee(payload) {
  const response = await fetch(`${API_URL}/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  return parseResponse(response)
}

export async function updateEmployee(id, payload) {
  const response = await fetch(`${API_URL}/${id}/`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  return parseResponse(response)
}

export async function deleteEmployee(id) {
  const response = await fetch(`${API_URL}/${id}/`, {
    method: 'DELETE',
  })

  return parseResponse(response)
}