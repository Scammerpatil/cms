"use client";
import Navbar from "@/components/Navbar";
import { Product } from "@/types/Product";
import { IconPencil, IconRestore, IconTrash } from "@tabler/icons-react";
import axios, { AxiosResponse } from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const SkeletonLoader = () => (
  <tr className="animate-pulse">
    <td className="h-6 skeleton p-4 rounded w-12"></td>
    <td className="h-6 skeleton p-4 rounded w-48"></td>
    <td className="h-6 skeleton p-4 rounded w-64"></td>
    <td className="h-6 skeleton p-4 rounded w-32"></td>
    <td className="h-6 skeleton p-4 rounded w-32"></td>
    <td className="h-6 skeleton p-4 rounded w-32"></td>
    <td className="h-6 skeleton p-4 rounded w-32"></td>
    <td className="h-6 skeleton p-4 rounded w-32"></td>
    <td className="h-6 skeleton p-4 rounded w-16"></td>
    <td className="h-6 skeleton p-4 rounded w-24"></td>
  </tr>
);

export default function ManageProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [formData, setFormData] = useState<Product | null>(null);

  const fetchLiveProducts = async () => {
    try {
      const response: AxiosResponse<Product[]> = await axios.get(
        "/api/products/get-products"
      );
      setProducts(response.data);
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching products:", error);
      setIsLoading(false);
    }
  };

  const handleUpdateProduct = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formData) {
      try {
        const res = axios.put(`/api/products/update-product`, { formData });
        toast.promise(res, {
          loading: "Updating...",
          success: "Product updated successfully!",
          error: "Error updating product.",
        });
        fetchLiveProducts();
        (
          document.getElementById("edit_product_modal") as HTMLDialogElement
        )?.close();
      } catch (error) {
        console.error("Error updating product:", error);
      }
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    if (
      !confirm(
        "This is a soft delete. The product will not be deleted permanently. Do you want to proceed?"
      )
    )
      return;
    try {
      const res = axios.put(`/api/products/delete-product?id=${productId}`);
      toast.promise(res, {
        loading: "Deleting...",
        success: "Product deleted successfully!",
        error: "Error deleting product.",
      });
      fetchLiveProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  const handleRestoreProduct = async (productId: string) => {
    if (!confirm("Do you want to restore this product?")) return;
    try {
      const res = axios.put(`/api/products/restore-product?id=${productId}`);
      toast.promise(res, {
        loading: "Restoring...",
        success: "Product restored successfully!",
        error: "Error restoring product.",
      });
      fetchLiveProducts();
    } catch (error) {
      console.error("Error restoring product:", error);
    }
  };

  useEffect(() => {
    fetchLiveProducts();
  }, []);

  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />
      <h1 className="font-bold text-3xl text-center uppercase w-full bg-base-300/60 py-6">
        ⭐ Manage Product ⭐
      </h1>
      <div className="overflow-x-auto mt-6 max-w-7xl px-10 py-6 mx-auto bg-base-300 rounded-2xl">
        <table className="table table-zebra">
          <thead>
            <tr>
              <th>#</th>
              <th>Product Name</th>
              <th>Product Description</th>
              <th>Product Status</th>
              <th>Created By</th>
              <th>Created At</th>
              <th>Updated By</th>
              <th>Updated At</th>
              <th>Is Deleted</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading
              ? Array(6)
                  .fill(null)
                  .map((_, index) => <SkeletonLoader key={index} />)
              : products.map((product, index) => (
                  <tr key={product.product_id}>
                    <th className="p-4">{product.product_id}</th>
                    <td className="p-4">{product.product_name}</td>
                    <td className="p-4">{product.product_desc}</td>
                    <td className="p-4">{product.status}</td>
                    <td className="p-4 capitalize">{product.created_by}</td>
                    <td className="p-4">
                      {new Date(product.created_at).toLocaleDateString()}
                    </td>
                    <td className="p-4 capitalize">
                      {product.updated_by || "NA"}
                    </td>
                    <td className="p-4">
                      {new Date(product.updated_at).toLocaleDateString()}
                    </td>
                    <td className="p-4">{product.is_deleted ? "Yes" : "No"}</td>
                    <td className="p-4 flex gap-3">
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => {
                          setFormData({ ...product });
                          (
                            document.getElementById(
                              "edit_product_modal"
                            ) as HTMLDialogElement
                          )?.showModal();
                        }}
                      >
                        <IconPencil size={16} className="mr-1" />
                        Edit
                      </button>
                      {product.is_deleted ? (
                        <button
                          className="btn btn-sm btn-accent"
                          onClick={() =>
                            handleRestoreProduct(product.product_id)
                          }
                        >
                          <IconRestore size={16} className="mr-1" />
                          Restore
                        </button>
                      ) : (
                        <button
                          className="btn btn-sm btn-error"
                          onClick={() =>
                            handleDeleteProduct(product.product_id)
                          }
                        >
                          <IconTrash size={16} className="mr-1" />
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>

      {/* Modal for editing product */}
      {formData && (
        <dialog
          id="edit_product_modal"
          className="modal modal-bottom sm:modal-middle"
        >
          <div className="modal-box">
            <h3 className="font-bold text-xl text-center uppercase">
              Edit Product : {formData.product_name}
            </h3>
            <div className="modal-action w-full">
              <form
                method="dialog"
                action="post"
                className="w-full"
                onSubmit={(e) => handleUpdateProduct(e)}
              >
                {/* Name */}
                <fieldset className="fieldset">
                  <legend className="fieldset-legend text-base capitalize">
                    What is the product name ?{" "}
                    <span className="text-error">*</span>
                  </legend>
                  <input
                    type="text"
                    className="input input-primary w-full"
                    placeholder="Type product name"
                    value={formData!.product_name}
                    readOnly
                    onChange={(e) =>
                      setFormData({ ...formData, product_name: e.target.value })
                    }
                  />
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
                    value={formData!.product_desc}
                    onChange={(e) =>
                      setFormData({ ...formData, product_desc: e.target.value })
                    }
                  />
                </fieldset>
                {/* Status */}
                <fieldset className="fieldset">
                  <legend className="fieldset-legend text-base capitalize">
                    What is the product status ?{" "}
                    <span className="text-error">*</span>
                  </legend>
                  <select
                    className="select select-primary w-full"
                    value={formData!.status}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        status: e.target.value as
                          | "Draft"
                          | "Published"
                          | "Archived",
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
                {/* Created By */}
                <fieldset className="fieldset">
                  <legend className="fieldset-legend text-base capitalize">
                    Who is updating this product ?{" "}
                    <span className="text-error">*</span>
                  </legend>
                  <input
                    type="text"
                    className="input input-primary w-full"
                    placeholder="Type your name"
                    value={formData!.updated_by || "editor"}
                    readOnly
                    onChange={(e) =>
                      setFormData({ ...formData, updated_by: e.target.value })
                    }
                  />
                </fieldset>
                <button type="submit" className="btn btn-accent w-full mt-4">
                  Submit
                </button>
              </form>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}
