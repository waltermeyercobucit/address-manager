import { NextRequest, NextResponse } from 'next/server';
import * as XLSX from 'xlsx';
import fs from 'fs';
import path from 'path';

const EXCEL_FILE = path.join(process.cwd(), 'addresses.xlsx');

// Helper to read addresses from Excel
function readAddresses() {
  if (!fs.existsSync(EXCEL_FILE)) {
    return [];
  }
  const workbook = XLSX.readFile(EXCEL_FILE);
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  return XLSX.utils.sheet_to_json(worksheet);
}

// Helper to write addresses to Excel
function writeAddresses(addresses: any[]) {
  const worksheet = XLSX.utils.json_to_sheet(addresses);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Addresses');
  XLSX.writeFile(workbook, EXCEL_FILE);
}

export async function GET() {
  try {
    const addresses = readAddresses();
    return NextResponse.json(addresses);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read addresses' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const addresses = readAddresses();
    addresses.push(body);
    writeAddresses(addresses);
    return NextResponse.json({ message: 'Address added successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add address' }, { status: 500 });
  }
}