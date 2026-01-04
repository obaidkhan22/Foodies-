"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import classes from "./navlink.module.css";
const NavLink = ({ href, children }: { href: string; children: ReactNode }) => {
  const pathname = usePathname();
  return (
    <Link
      className={
        pathname.startsWith(href)
          ? `${classes.link} ${classes.active}`
          : classes.link
      }
      href={href}
    >
      {children}
    </Link>
  );
};

export default NavLink;
