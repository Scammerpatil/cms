import dbConfig from "@/middlewares/db.config";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(req: NextRequest) {
  const { formData } = await req.json();
  try {
    const connection = await dbConfig();
    const query = `
      UPDATE Products
      SET 
        product_desc = '${formData.product_desc}', 
        updated_by = 'editor', 
        updated_at = '${new Date()
          .toISOString()
          .slice(0, 19)
          .replace("T", " ")}',
        status = '${formData.status}'
      WHERE product_id = ${formData.product_id};
    `;
    await connection!.query(query);
    return NextResponse.json({ message: "Product updated successfully!" });
  } catch (error) {
    console.log("Something went wrong!!!", error);
    return NextResponse.json(
      { message: "Something went wrong!!!" },
      { status: 500 }
    );
  }
}
