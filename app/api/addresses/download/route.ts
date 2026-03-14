import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const EXCEL_FILE = path.join(process.cwd(), 'addresses.xlsx');

export async function GET() {
  try {
    if (!fs.existsSync(EXCEL_FILE)) {
      return NextResponse.json({ error: 'No addresses file found' }, { status: 404 });
    }
    const fileBuffer = fs.readFileSync(EXCEL_FILE);
    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': 'attachment; filename=addresses.xlsx',
      },
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to download file' }, { status: 500 });
  }
}