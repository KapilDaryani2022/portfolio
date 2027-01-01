'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import NextLogo from '../../../public/images/logo-2.png'
import Link from 'next/link';

const Header: React.FC = () => {
    const [toggle, setToggle] = useState(false);
    const [transiton, setTransition] = useState(false);
    const [showContent, setShowContent] = useState(false);
    useEffect(() => {
        if (toggle) {
            document.body.classList.add('nav-open');

            const transitionTimer = setTimeout(() => {
                setTransition(true);
            }, 1000);

            const contentTimer = setTimeout(() => {
                setShowContent(true);
            }, 800);

            return () => {
                clearTimeout(transitionTimer);
                clearTimeout(contentTimer);
            };
        } else {
            document.body.classList.remove('nav-open');
            setTransition(false);
            setShowContent(false);
        }
    }, [toggle]);

    // Cleanup when component unmounts
    useEffect(() => {
        return () => {
            document.body.classList.remove('nav-open');
        };
    }, []);

    const closeMenu = () => {
        setToggle(false);
    };
  return (
    <>
        <header>
            <div className="container">
                <div className="header--content">
                    <div className="header--content--left">
                        <Link href={'/'} className="logo">
                            <Image src={NextLogo} alt="logo" />
                           {/* KAPIL */}
                        </Link>
                    </div>
                    <div className="header--content--right">
                        <a
                            href="/kapil-daryani-resume.pdf"
                            download
                            className="resume"
                        >
                            Resume
                        </a>
                        <div className={toggle ? "toggle active" : "toggle"} onClick={()=>{setToggle(!toggle)}}>
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                </div>
            </div>
        </header>
        <span className={`${toggle ? 'active' : ''} animated ${transiton ? 'transiton' : ''}`}></span>
        <span className={`${toggle ? 'active' : ''} animated animated-2 ${transiton ? 'transiton' : ''}`}></span>
        {
            showContent &&
            <div className='header-content'>
                <div className="container">
                    <div className="header--links">
                        <div>
                            <Link onClick={closeMenu} className='fade-up' href={'/#about'}>About</Link>
                        </div>
                        <div>
                            <Link onClick={closeMenu} className='fade-up third' href={'/projects'}>Projects</Link>
                        </div>
                        <div>
                            <Link onClick={closeMenu} className='fade-up third' href={'/games'}>Games</Link>
                        </div>
                        <div>
                            <Link onClick={closeMenu} className='fade-up third' href={'/tools'}>Tools</Link>
                        </div>
                        <div>
                            <Link onClick={closeMenu} className='fade-up fourth' href={'/#experience'}>Experience</Link>
                        </div>
                        <div>
                            <Link onClick={closeMenu} className='fade-up second' href={'/#skills'}>Skills</Link>
                        </div>
                        <div>
                            <Link onClick={closeMenu} className='fade-up fifth' href={'/contact'}>Contact</Link>
                        </div>
                    </div>
                    <div className="header-right--content fade-up fourth">
                        <a href="mailto:kapildaryani5802@gmail.com">kapildaryani5802@gmail.com</a>
                        <div className="header-social-list">
                            <a href="https://www.linkedin.com/in/kapildaryani/" target="_blank" rel="noreferrer">
                                <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><title>LinkedIn</title><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                            </a>
                            <a href="https://github.com/KapilDaryani2022" target="_blank" rel="noreferrer">
                                <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-github"><title>GitHub</title><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                            </a>
                            {/* <a href="https://twitter.com/kapil_singh_" target="_blank" rel="noreferrer">
                                <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><title>CodePen</title><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"></polygon><line x1="12" y1="22" x2="12" y2="15.5"></line><polyline points="22 8.5 12 15.5 2 8.5"></polyline><polyline points="2 15.5 12 8.5 22 15.5"></polyline><line x1="12" y1="2" x2="12" y2="8.5"></line></svg>
                            </a> */}
                            <a href="https://www.instagram.com/kapil_daryani05/" target="_blank" rel="noreferrer">
                                <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><title>Instagram</title><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        }
    </>
  );
};

export default Header;
