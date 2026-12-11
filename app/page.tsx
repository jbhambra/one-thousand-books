'use client'

import { useState } from 'react';
import { FaBars, FaHome, FaInfo, FaServicestack, FaPhone } from 'react-icons/fa'; // Import icons from react-icons
import BookSharpIcon from '@mui/icons-material/BookSharp';
import { green } from '@mui/material/colors';
import Typography from '@mui/material/Typography';
import './App.css';
import { Navbar } from "./components/navbar";


export default function Home() {
    const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <header className="hero">
        <div className="hero-sky" aria-hidden />
        <div className="hero-inner">
          <div className="hero-bar">
            <span className="brand">
              <BookSharpIcon sx={{ color: green[500], fontSize: 20}} /> One Thousand Books
            </span>
            <div className="hero-controls">
                    <Navbar />
            </div>
          </div>
          <h1 className="hero-title">
            Which books are worth reading
            <br />
            <span className="hero-title-accent">
              this weekend?
            </span>
          </h1>
          <p className="hero-sub">
            Next reads listed for inspiration, easy reading levels first.
          </p>
            Spooky Halloween

        </div>
      </header>
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
      </main>
    </div>
  );
}
