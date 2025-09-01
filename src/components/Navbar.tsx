import {
  IconBuildingSkyscraper,
  IconMenu2,
  IconSitemap,
} from "@tabler/icons-react";
import Link from "next/link";
import ThemeToggler from "./ThemeToggler";

export default function Navbar() {
  return (
    <div className="navbar bg-base-300 shadow-sm px-10">
      <div className="navbar-start">
        <div className="dropdown lg:hidden">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
            <IconMenu2 size={24} />
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {["add-product", "manage-products", "live-products"].map((item) => (
              <li key={item}>
                <Link href={`/${item}`} className="btn btn-ghost text-base">
                  {item
                    .replace("-", " ")
                    .replace(/\b\w/g, (c) => c.toUpperCase())}
                </Link>
              </li>
            ))}
            <ThemeToggler className="" />
          </ul>
        </div>
        <Link href="/" className="space-x-3 flex items-center">
          <IconSitemap size={50} className="text-primary" />
          <div className="flex flex-col items-start gap-1">
            <div className="flex items-center gap-[2px]">
              <span className="text-primary font-extrabold text-xl">
                Content
              </span>
              <span className="text-accent font-semibold text-xl">Manager</span>
            </div>
            <hr className="w-full border border-base-content hidden lg:block" />
            <span className="text-sm text-base-content/70 italic hidden lg:block">
              Assignment for Content Manager System
            </span>
          </div>
        </Link>
      </div>
      <div className="navbar-end space-x-2">
        <Link href="/add-product" className="btn btn-accent hidden lg:flex">
          Add Product <IconBuildingSkyscraper size={24} />
        </Link>
        <Link
          href="/manage-products"
          className="btn btn-secondary hidden lg:flex"
        >
          Manage Products <IconBuildingSkyscraper size={24} />
        </Link>
        <Link
          href="/live-products"
          className="btn btn-secondary hidden lg:flex"
        >
          Live Products <IconBuildingSkyscraper size={24} />
        </Link>
        <ThemeToggler className="hidden lg:flex" />
      </div>
    </div>
  );
}
