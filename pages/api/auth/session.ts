// pages/api/auth/session.ts
// import { verifyToken } from '../../../lib/auth'
import { NextApiRequest, NextApiResponse } from 'next'
const BASE_BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001'
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' })
  }
const req_token = process.env.NEXT_PUBLIC_AUTH_TOKEN_NAME ?? 'authToken';
const token = req.cookies[req_token];
  if (!token) {
    return res.status(401).json({ message: 'Not authenticated' })
  }

  // const decoded = verifyToken(token)

  // if (!decoded) {
  //   return res.status(401).json({ message: 'Invalid token' })
  // }

  try {
    const checkResponse = await fetch(`${BASE_BACKEND_URL}/check/auth`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        'X-Platform': 'WEB',
      },
      credentials: 'include' // Ensure cookies are sent with the request
    })

    if (!checkResponse.ok) {
      const errorData = await checkResponse.json()
      return res.status(checkResponse.status).json({ message: errorData.message || 'Failed to fetch session' })
    }
    const user = await checkResponse.json()

    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }
    // add token to user object
    user.token = token;
    res.status(200).json(user);
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Failed to fetch session' })
  }
}