import { NextResponse } from "next/server"
import { getCurrentUser } from "@/lib/auth-server"

// Set route to force-dynamic to avoid static generation issues with cookies
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const user = await getCurrentUser()

    if (!user) {
      return NextResponse.json(null)
    }

    return NextResponse.json({
      id: user.id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
    })
  } catch (error) {
    console.error("Error getting current user:", error)
    return NextResponse.json({ error: "Failed to get user" }, { status: 500 })
  }
}