import Link from "next/link";
import logo from "../../public/images/logo.png";
import Image from "next/image";
import HeaderBackground from "./HeaderBackground";
import classes from "./header.module.css";
import NavLink from "./NavLink";
const Header = () => {
  return (
    <>
      <HeaderBackground />
      <header className={classes.header}>
        <Link className={classes.logo} href="/">
          <Image src={logo} alt="a plate with food" priority />
          NEXTLEVEL FOOD
        </Link>
        <nav className={classes.nav}>
          <ul>
            <li>
              <NavLink href="/meals">Brows Meals</NavLink>
            </li>
            <li>
              <NavLink href="/community">Join Community</NavLink>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
};

export default Header;
