import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const location = useLocation();
  const path = location.pathname;

  const getLinkClass = (targetPath) => {
    const baseClass = "transition-colors duration-200 font-serif newsreader tracking-tight h-full flex items-center";
    if (path === targetPath) {
      return `${baseClass} text-slate-900 dark:text-white font-semibold border-b-2 border-slate-900 dark:border-white`;
    }
    return `${baseClass} text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200`;
  };

  return (
    <header className="sticky top-0 z-50 w-full flex justify-between items-center px-8 h-16 max-w-[1280px] mx-auto bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
      <div className="flex items-center gap-2">
        <Link to="/" className="text-xl font-bold text-slate-900 dark:text-white font-serif newsreader tracking-tight">
          CivicPath
        </Link>
      </div>
      <nav className="hidden md:flex items-center gap-8 h-full">
        <Link to="/timeline" className={getLinkClass('/timeline')}>Timeline</Link>
        <Link to="/registration" className={getLinkClass('/registration')}>Registration</Link>
        <Link to="/how-it-works" className={getLinkClass('/how-it-works')}>How it Works</Link>
        <Link to="/resources" className={getLinkClass('/resources')}>Resources</Link>
      </nav>
      <div className="flex items-center gap-4">
        <Link to="/registration" className="bg-primary text-on-primary px-5 py-2 rounded-lg font-label-lg hover:opacity-90 transition-opacity active:opacity-80 block text-center">
          Register to Vote
        </Link>
      </div>
    </header>
  );
};

export default Navigation;
