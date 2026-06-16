import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

export async function GET() {
  const dir = path.join(process.cwd(), "public", "sounds", "logout");
  const files = fs.readdirSync(dir).filter(f => /\.(mp3|wav|ogg)$/.test(f));
  const random = files[Math.floor(Math.random() * files.length)];
  return NextResponse.json({ file: `/sounds/logout/${random}` });
}