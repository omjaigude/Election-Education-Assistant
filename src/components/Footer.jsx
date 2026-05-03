import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full py-12 px-8 flex flex-col md:flex-row justify-between items-center max-w-[1280px] mx-auto bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 font-serif newsreader text-sm mt-auto">
      <div className="mb-md md:mb-0 text-center md:text-left">
        <span className="font-bold text-slate-900 dark:text-white block mb-2 text-lg">CivicPath</span>
        <p className="text-slate-500 dark:text-slate-400">© 2024 Election Process Education. Institutional Trust & Modern Accessibility.</p>
      </div>
      <div className="flex gap-sm mt-4 md:mt-0">
        <a className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer" href="#">Privacy Policy</a>
        <a className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer" href="#">Terms of Service</a>
        <a className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer" href="#">Accessibility</a>
        <a className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer" href="#">Contact Us</a>
      </div>
    </footer>
  );
};

export default Footer;
