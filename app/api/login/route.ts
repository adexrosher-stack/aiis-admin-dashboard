import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const { username, password } = await req.json()
    // simple example: replace with real auth
    if (username === 'admin' && password === 'admin') {
      const res = NextResponse.json({ ok: true })
      res.headers.append('Set-Cookie', `token=validtoken; Path=/; HttpOnly; Max-Age=3600; SameSite=Lax`)
      return res
    }
    return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 })
  } catch (err) {
    return NextResponse.json({ message: 'Bad request' }, { status: 400 })
  }
}
