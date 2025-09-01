import dbConfig from "@/middlewares/db.config";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const productId = searchParams.get("id");
  try {
    const connection = await dbConfig();
    const result = await connection!.query(
      "UPDATE Products SET is_deleted = FALSE, updated_by = 'admin' WHERE product_id = ?;",
      [productId]
    );
    return NextResponse.json(
      { message: "Product restored successfully!" },
      { status: 200 }
    );
  } catch (error) {
    console.log("Something went wrong!!!", error);
    return NextResponse.json(
      { message: "Something went wrong!!!" },
      { status: 500 }
    );
  }
}
