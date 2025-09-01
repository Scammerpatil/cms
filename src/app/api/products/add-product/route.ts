import dbConfig from "@/middlewares/db.config";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { product } = await req.json();
  try {
    const connection = await dbConfig();
    if (!connection) {
      return NextResponse.json(
        { error: "Database Connection Failed" },
        { status: 500 }
      );
    }
    const query = `
      INSERT INTO Products (product_name, product_desc, created_by, updated_at, status)
      VALUES (?, ?, ?, ?, ?)
    `;
    const values = [
      product.product_name,
      product.product_desc,
      product.created_by,
      new Date(),
      product.status,
    ];
    await connection.execute(query, values);
    return NextResponse.json(
      { message: "Product added successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.log("Something went wrong!!!", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
