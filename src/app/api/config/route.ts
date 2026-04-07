import { promises as fs } from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';

export async function GET() {
  const configPath = path.join(process.cwd(), 'src/data/config.json');
  const config = JSON.parse(await fs.readFile(configPath, 'utf-8'));
  return NextResponse.json(config);
}