import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs/promises'
import path from 'path'

async function readJson(filePath: string) {
  try {
    const txt = await fs.readFile(filePath, 'utf8')
    return JSON.parse(txt || '[]')
  } catch {
    return []
  }
}

async function writeJson(filePath: string, data: any) {
  await fs.mkdir(path.dirname(filePath), { recursive: true })
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8')
}

export async function POST(request: NextRequest) {
  try {
    const { name, phone, email, plan } = await request.json()
    
    if (!name || !phone || !email || !plan) {
      return NextResponse.json(
        { success: false, message: 'All fields required' },
        { status: 400 }
      )
    }

    const entry = {
      id: Date.now(),
      name,
      phone,
      email,
      plan,
      createdAt: new Date().toISOString(),
    }

    const file = path.join(process.cwd(), 'data', 'registrations.json')
    const arr = await readJson(file)
    arr.push(entry)
    await writeJson(file, arr)

    return NextResponse.json({
      success: true,
      message: 'Registered successfully',
      entry,
    })
  } catch (err) {
    console.error('Register error:', err)
    return NextResponse.json(
      { success: false, message: 'Server error' },
      { status: 500 }
    )
  }
}


