'use server'

type RegisterPayload = {
  username: string
  email: string
  password: string
}

export const register = async (data: RegisterPayload) => {
  if (!process.env.BASE_API) {
    throw new Error('BASE_API env variable is missing')
  }

  const url = `${process.env.BASE_API}/user`
  console.log('Calling API:', url)

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
      cache: 'no-store',
    })

    if (!res.ok) {
      const text = await res.text()
      throw new Error(`API Error ${res.status}: ${text}`)
    }

    return await res.json()
  } catch (error) {
    console.error('FETCH FAILED:', error)
    throw new Error('Unable to reach backend API')
  }
}
