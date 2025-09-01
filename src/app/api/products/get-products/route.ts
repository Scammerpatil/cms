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
    const query = `SELECT * FROM Products`;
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
