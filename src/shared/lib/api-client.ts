import ky from 'ky'

const API_URL = import.meta.env.VITE_API_URL || '/api'

export const apiClient = ky.create({
  prefixUrl: API_URL,
  credentials: 'include',
  hooks: {
    beforeError: [
      async (error) => {
        const { response } = error
        if (response) {
          try {
            const body = await response.json()
            error.message = (body as { message?: string }).message || error.message
          } catch {
            // ignore
          }
        }
        return error
      },
    ],
  },
})
