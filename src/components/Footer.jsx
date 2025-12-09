import React from 'react';
import { Link000 } from './ui/skiper-ui/skiper40';

const Footer = () => {
  // Define footer sections and links
  const footerLinks = [
    {
      title: "Navigation",
      links: ["About", "Works", "Services", "Blog"],
    },
    {
      title: "Social",
      links: ["Twitter (X)", "LinkedIn", "Dribble"],
    },
    {
      title: "Legals",
      links: ["Privacy Policy", "Terms of Service"],
    },
  ];

  return (
    <footer className="bg-black text-white py-16 px-20 mx-6 rounded-3xl h-screen flex flex-col justify-between">
      <div className="max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-10">
        {footerLinks.map((section, idx) => (
          <div key={idx}>
            <h3 className="text-md text-gray-400 font-medium mb-4">{section.title}</h3>
            <ul className="flex flex-col gap-2">
              {section.links.map((link, i) => (
                
                <Link000 key={i} className="w-fit font-bold text-2xl">{link}</Link000>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div>
        <p>© 2025 Acrocode. All rights reserved.</p>
      </div>
      <div>
        
        <h1 className='text-[270px] font-extrabold text-center'>ACROCODE</h1>
      </div>
    </footer>
  );
};

export default Footer;
