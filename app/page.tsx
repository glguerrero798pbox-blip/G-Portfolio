"use client";

import Link from "next/link";
import Image from "next/image";
import "./page.css";

export default function Home() {
  return (
    <>
      <header>
        <h3>
          Gabriel Louise Guerrero / <span>Portfolio</span>
        </h3>
        <nav>
          <ul>
            <li>
              <Link href="/">Portfolio</Link>
            </li>
            <li>
              <Link href="/about">About Me</Link>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="intro">
          <h3>Hi! I'm Gab</h3>
          <p>Aspiring Web Developer</p>
        </section>

        <section className="profile">
          <Image
            src="/images/gab.jpg"
            alt="Profile Picture"
            width={250}
            height={250}
          />
        </section>
      </main>
    </>
  );
}
