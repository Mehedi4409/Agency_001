import React from 'react';
import { Link } from 'react-router';
import { Link002 } from './ui/skiper-ui/skiper40';
// import ShimmerButton from "./ui/shimmer-button"
import {ShimmerButton} from "./ui/shimmer-button"

const Navbar = () => {

    const navlinks = [
        { name: "Home", path: "/" },
        { name: "Works", path: "/works" },
        { name: "Services", path: "/services" },
        { name: "About", path: "/about" },
        { name: "Blog", path: "/blog" },
    ]
    return (
        <div className='px-20 py- flex items-center justify-between'>
            {/* logo */}
            <div>
                <h2 className='text-4xl text-shadow-xs font-bold text-orange-500'>AcroCode.</h2>
            </div>

            {/* nav links */}
            <div className='space-x-4 flex'>
                {navlinks.map((link) =>
                    <Link002 className=" cursor-pointer" key={link.name} to={link.path}>
                        {link.name}
                    </Link002>
                )}
            </div>

            {/* contact */}
            <div>
                <ShimmerButton>
                    Contact
                </ShimmerButton>
            </div>
        </div>
    );
};

export default Navbar;