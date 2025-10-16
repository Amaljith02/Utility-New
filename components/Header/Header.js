"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Header.module.scss";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 1) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`${styles.header_main_section} ${isScrolled ? styles.scrolled : ""
        }`}
    >
      <div className={`container ${styles.header_container}`}>
        <div className={styles.top_nav}>
          <div className={styles.contact_box}>
            <span>+971 505794931</span>
            <span>promisegoldrefinery@gmail.com</span>
          </div>
        </div>

        <nav className={styles.header_nav}>
          <div className={styles.logo_top}>
            <Image
              src="/images/logo1.png"
              alt="Promise Gold Refinery"
              width={300}
              height={300}
              priority
            />
          </div>

          <div className={styles.logo_box}>
            <Image
              src="/images/logo.png"
              alt="Promise Gold Refinery"
              width={300}
              height={300}
              priority
            />
          </div>

          <ul className={styles.nav_links}>
            <li><Link href="#">Home</Link></li>
            <li><Link href="#">About</Link></li>
            <li><Link href="#">Services</Link></li>
            <li><Link href="#">Team</Link></li>
            <li><Link href="#">Gallery</Link></li>
            <li><Link href="#">Contact</Link></li>
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default Header;
