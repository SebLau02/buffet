import { NextResponse } from "next/server"
import pkg from "../../package.json"

export async function GET() {
  return NextResponse.json({
    status: "ok",
    app: pkg.name,
    version: pkg.version,
  })
}

export async function HEAD() {
  return new Response(null, { status: 200 })
}
