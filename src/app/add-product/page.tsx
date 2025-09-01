"use client";
import Navbar from "@/components/Navbar";
import { Product } from "@/types/Product";
import axios, { AxiosResponse } from "axios";
import { useState } from "react";
import toast from "react-hot-toast";

export default function AddProduct() {
  const [product, setProduct] = useState<Product>({
    product_id: "",
    product_name: "",
    product_desc: "",
    status: "Draft",
    created_by: "admin",
    created_at: new Date(),
    updated_at: new Date(),
    updated_by: "",
    is_deleted: false,
  });
  const validateForm = () => {
    if (!product.product_name) {
      toast.error("Please enter product name");
      return false;
    }
    if (!product.product_desc) {
      toast.error("Please enter product description");
      return false;
    }
    if (!product.status) {
      toast.error("Please select product status");
      return false;
    }
    if (!product.created_by) {
      toast.error("Please enter your name");
      return false;
    }
    return true;
  };
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;
    // Handle form submission
    const res = axios.post(`/api/products/add-product`, { product });
    toast.promise(res, {
      loading: "Adding Product...",
      success: () => {
        setProduct({
          product_id: "",
          product_name: "",
          product_desc: "",
          status: "Draft",
          created_by: "admin",
          created_at: new Date(),
          updated_at: new Date(),
          updated_by: "",
          is_deleted: false,
        });
        return "Product Added Successfully";
      },
      error: (err) => {
        console.error(err);
        return "Error Adding Product";
      },
    });
  };
  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      <h1 className="font-bold text-3xl text-center uppercase w-full bg-base-300/60 py-6">
        ⭐ Add Product ⭐
      </h1>
      <section className="max-w-7xl mx-4 lg:mx-auto mt-2 h-full my-auto">
        <form
          action="post"
          className="p-4 lg:p-10 border border-base-content rounded-2xl shadow-2xl bg-base-300 lg:space-y-4"
          onSubmit={(e) => handleSubmit(e)}
        >
          {/* Name */}
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-base capitalize">
              What is the product name ? <span className="text-error">*</span>
            </legend>
            <select
              className="select select-primary w-full"
              value={product.product_name}
              onChange={(e) =>
                setProduct({ ...product, product_name: e.target.value })
              }
            >
              <option value="">Select product</option>
              {["Product A", "Product B"].map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </fieldset>
          {/* Description */}
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-base capitalize">
              What is the product description ?{" "}
              <span className="text-error">*</span>
            </legend>
            <textarea
              className="textarea textarea-primary w-full"
              placeholder="Type product description"
              value={product.product_desc}
              onChange={(e) =>
                setProduct({ ...product, product_desc: e.target.value })
              }
            />
          </fieldset>
          {/* Status */}
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-base capitalize">
              What is the product status ? <span className="text-error">*</span>
            </legend>
            <select
              className="select select-primary w-full"
              value={product.status}
              onChange={(e) =>
                setProduct({
                  ...product,
                  status: e.target.value as "Draft" | "Published" | "Archived",
                })
              }
            >
              <option value="">Select state</option>
              {["Draft", "Published", "Archived"].map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </fieldset>
          <button type="submit" className="btn btn-accent w-full mt-4">
            Submit
          </button>
        </form>
      </section>
    </div>
  );
}
