import { NextResponse } from 'next/server'

export async function GET() {
  try {
    // Forward request to Laravel backend to get current user
    const response = await fetch(`${process.env.LARAVEL_URL || 'http://localhost:8000'}/api/user`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      credentials: 'include'
    })

    if (!response.ok) {
      return NextResponse.json(
        { message: 'Unauthenticated' }, 
        { status: 401 }
      )
    }

    const data = await response.json()

    return NextResponse.json({ 
      success: true,
      data: data
    })
  } catch (err) {
    console.error('Get current user error:', err)
    return NextResponse.json({ message: 'Server error' }, { status: 500 })
  }
}
