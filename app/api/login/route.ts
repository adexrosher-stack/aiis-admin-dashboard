import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json()
    
    // Forward login request to Laravel backend with cookie support
    const response = await fetch(`${process.env.LARAVEL_URL || 'http://localhost:8000'}/api/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({ email, password })
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json(
        { message: data.message || 'Invalid credentials' }, 
        { status: response.status }
      )
    }

    // Extract cookies from Laravel response and pass them through
    const setCookieHeader = response.headers.get('set-cookie')
    const res = NextResponse.json({ 
      success: true,
      admin: data.admin || data.data
    })

    if (setCookieHeader) {
      res.headers.append('Set-Cookie', setCookieHeader)
    }

    return res
  } catch (err) {
    console.error('Login error:', err)
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}
