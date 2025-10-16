"use client";
import React from "react";
import Image from "next/image";
import styles from "./UserHome.module.scss"; // ✅ CSS Module import

const UserHome = () => {
  return (
    <div className={styles.userhomeMainBody}
      style={{
        backgroundImage: 'url(/images/home-background.jpg)'
      }}>
      <div className={`container ${styles.userhomeIntroductionBody}`}
      >


        <div className={styles.userhomeIntroRightBody}>
          <h1 className={styles.userhomeIntroTitle}>
            Discover Your   Perfect Wedding Photographer
          </h1>

          <p className={styles.userhomeIntroParagraph}>
            Welcome to Frame Finder, your premier destination for selecting
            exceptional photographers to capture your most cherished memories.
            At Frame Finder, we specialize in delivering premium services and
            ensuring unique results for your wedding photography needs. Trust us
            to help you find the perfect photographer who will beautifully
            encapsulate your special moments, ensuring they are preserved for a
            lifetime of enjoyment.
          </p>

          <button className={'button'}>
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserHome;
