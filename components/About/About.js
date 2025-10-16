"use client";
import React, { useEffect, useRef } from "react";
import styles from "./About.module.scss";
import Image from "next/image";
import { TextSplit } from "../TextSplit";


const About = () => {


    return (
        <div className={styles.about_section}>
            <div className={`container pt_150 pb_150 ${styles.about_container}`}>
                <div className={styles.content_sec}>
                    <h2>

                        <TextSplit title={'About Our Refinery'} />
                    </h2>
                    <p data-aos='fade-up'>
                        Promise Gold Refinery is a state-of-the-art precious metals refining
                        facility located in Sharja. Established in 2024, our refinery utilizes
                        the latest technologies and processes to provide exceptional refining
                        services to a global clientele.
                        <br />
                        At Promise Gold Refinery, we pride ourselves on our commitment to
                        responsible sourcing practices in full compliance with OECD
                        guidelines. Our refinery adheres to stringent quality control
                        measures and follows industry best practices to ensure transparency
                        and accountability throughout the refining process.
                        <br />
                        Our services cater to a diverse range of clients, including artisanal
                        and small-scale miners, large mining companies, jewelers, industrial
                        corporations, commercial banks, and governments. We offer customized
                        solutions tailored to meet the unique needs of each client, delivering
                        refined precious metals of the highest purity and quality.
                    </p>
                </div>

                <div className={styles.image_sec} data-aos='fade-left'>
                    <Image
                        src={"/images/img3.jpg"}
                        height={500}
                        width={500}
                        alt="About Promise Gold Refinery"
                    />
                </div>
            </div>
            <div className={'lines_overlay'} data-aos='fade-up' >
                <Image src={'/images/lines.svg'} height={1000} width={1000} alt="" />
            </div>
        </div>
    );
};

export default About;
