"use client";
import Navbar from "@/components/Navbar";
import { IconCircleChevronRight } from "@tabler/icons-react";

export default function Home() {
  return (
    <div className="h-screen overflow-y-hidden">
      <Navbar />
      <section className="bg-base-300 h-[calc(100vh-4rem)] flex items-center">
        <div className="grid max-w-screen-xl px-4 py-8 mx-auto lg:gap-8 xl:gap-0 lg:py-16 lg:grid-cols-12">
          <div className="mr-auto place-self-center lg:col-span-7">
            <h1 className="max-w-2xl mb-4 text-4xl text-base-content font-extrabold tracking-tight leading-none md:text-5xl xl:text-6xl">
              Content Management System: GenoSpark Innovative Solutions Private
              Limited
            </h1>
            <p className="max-w-2xl mb-6 font-light text-base-content/70 lg:mb-8 md:text-lg lg:text-xl">
              GenoSpark Innovative Solutions Private Limited is dedicated to
              providing cutting-edge solutions for effective content management
              and collaboration.
            </p>
            <a
              href="/add-product"
              className="btn btn-primary text-base font-medium text-center rounded-lg mr-4"
            >
              Add Product
              <IconCircleChevronRight />
            </a>
            <a
              href="/view-products"
              className="btn btn-outline text-base font-medium text-center rounded-lg mr-4 lg:mt-0"
            >
              View Products
              <IconCircleChevronRight />
            </a>
          </div>
          <div className="lg:mt-0 lg:col-span-5">
            <img
              src="/content.png"
              alt="Content image from storyset"
              className="lg:w-full h-auto"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
