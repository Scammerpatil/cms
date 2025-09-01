export interface Product {
  product_id: string;
  product_name: string;
  product_desc: string;
  status: "Draft" | "Published" | "Archived";
  created_by: string;
  created_at: Date;
  updated_at: Date;
  updated_by: string;
  is_deleted: boolean;
}
