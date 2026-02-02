import { db } from '@/lib/db/db'
import { users } from '@/lib/db/schema'
import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'

export async function GET() {
  try {
    const result = await db.select().from(users)
    return NextResponse.json({ data: result }, { status: 200 })
  } catch (error) {
    return NextResponse.json(
      {
        message: error.message,
      },
      { status: 500 }
    )
  }
}

export async function POST(req) {
  try {
    const { name, email, role, password } = req.body
    const saltRounds = 10

    const hashedPassword = await bcrypt.hash(password, saltRounds)

    const user = await db.insert(users).values({
      name,
      email,
      role,
      password: hashedPassword,
    })
  } catch (error) {
    if (password <= 8) {
      NextResponse.json(
        {
          message: error.message,
          error: 'Password contain less than 8 characters',
        },
        {
          status: 400,
        }
      )
    }

    throw NextResponse.json(
      {
        message: error.message,
        error: 'Internal server error',
      },
      {
        status: 500,
      } 
    )
  }
}
