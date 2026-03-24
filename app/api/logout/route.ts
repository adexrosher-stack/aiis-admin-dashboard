import { NextResponse } from 'next/server'

export async function POST() {
  try {
    // Forward logout request to Laravel backend with cookie support
    const response = await fetch(`${process.env.LARAVEL_URL || 'http://localhost:8000'}/api/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      credentials: 'include'
    })

    // Clear cookies by setting them to expire
    const res = NextResponse.json({ 
      success: true 
    })

    // Clear session cookies
    res.headers.append('Set-Cookie', 'laravel_session=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; HttpOnly; SameSite=Lax')
    res.headers.append('Set-Cookie', 'XSRF-TOKEN=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT; HttpOnly; SameSite=Lax')

    return res
  } catch (err) {
    console.error('Logout error:', err)
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}
