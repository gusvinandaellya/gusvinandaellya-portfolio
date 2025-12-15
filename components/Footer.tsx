import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 border-t border-slate-800 bg-dark text-center">
      <p className="text-slate-500 text-sm">
        &copy; {new Date().getFullYear()} Gusvinanda Ellya Ruswati. Made with React, Tailwind & Gemini AI.
      </p>
    </footer>
  );
};

export default Footer;