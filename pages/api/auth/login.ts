import { setTokenCookie } from '@/lib/auth'
import { NextApiRequest, NextApiResponse } from 'next'

const BASE_BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL

if (!BASE_BACKEND_URL) {
  throw new Error('NEXT_PUBLIC_BACKEND_URL is not defined')
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const { email, password } = req.body

  try {
    const response = await fetch(`${BASE_BACKEND_URL}/login`, {
      method: 'POST',
      // add X-Platform header
      headers: {
        'Content-Type': 'application/json',
        'X-Platform': 'WEB',
      },
      body: JSON.stringify({ email, password }),
      credentials: 'include',
    })

    if (!response.ok) {
      const errorData = await response.json()
      // console.log(errorData);
      
      return res.status(response.status).json(errorData)
    }

    // Forward the Set-Cookie headers from backend to frontend
    // const cookies = response.headers.get('set-cookie');
    // if (cookies) {
    //   res.setHeader('Set-Cookie', cookies);
    // }

    const user = await response.json()
     // set cookie 
    setTokenCookie(res, user.token);
    res.status(200).json(user);
   
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ message: 'Internal server error' })
  }
}