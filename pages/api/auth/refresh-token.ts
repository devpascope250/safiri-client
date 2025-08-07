import { setTokenCookie } from '@/lib/auth'
import { NextApiRequest, NextApiResponse } from 'next'

const BASE_BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const { email, password } = req.body

  try {
    const response = await fetch(`${BASE_BACKEND_URL}/auth-refresh/token`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ token: req.cookies.refreshToken }),
      credentials: 'include',
    })

    if (!response.ok) {
      const errorData = await response.json()
      return res.status(response.status).json(errorData)
    }
    const user = await response.json()
     // set cookie 
    setTokenCookie(res, user.token);
    
    res.status(200).json(user);
   
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
}