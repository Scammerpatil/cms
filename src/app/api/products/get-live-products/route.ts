import dbConfig from "@/middlewares/db.config";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const connection = await dbConfig();
    if (!connection) {
      return NextResponse.json(
        { error: "Database Connection Failed" },
        { status: 500 }
      );
    }
    const query = `SELECT product_id, product_name, product_desc FROM Products WHERE status = 'Published' AND is_deleted = FALSE`;
    const [rows] = await connection.execute(query);
    return NextResponse.json(rows);
  } catch (error) {
    console.log("Something went wrong!!!", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
