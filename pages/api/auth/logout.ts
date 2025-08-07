import { clearTokenCookie } from "@/lib/auth";
import { NextApiRequest, NextApiResponse } from 'next';
const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001';
export default async function handler(req:NextApiRequest, res:NextApiResponse) {
    if (req.method !== 'POST') {
        return res.status(405).json({ message: 'Method not allowed' });
    }
    try{
    //  clearTokenCookie(res);
    const log_token = process.env.NEXT_PUBLIC_AUTH_TOKEN_NAME ?? 'authToken';
    const logout = await fetch(`${BACKEND_URL}/logout`, {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${req.cookies[log_token] || req.headers.authorization?.split(' ')[1]}`,
        },
    })
    if (logout.ok) {
        clearTokenCookie(res);
        res.status(200).json({ message: 'Logged out successfully' });
    } else {
        res.status(500).json({ message: 'Logout failed' });
    }
} catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
}