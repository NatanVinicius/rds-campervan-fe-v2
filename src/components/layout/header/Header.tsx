import { useState } from 'react';
import logoBlack from '../../../../assets/logo-black.png';
import { RiMenuFill } from 'react-icons/ri';
import { RiMenu3Fill } from 'react-icons/ri';
import MobileMenu from './MobileMenu';
import { DesktopMenu } from './DesktopMenu';

export const Header = () => {
  const [openMenuMobile, setOpenMenuMobile] = useState(false);

  return (
    <>
      <header
        className={`absolute w-full text-gray-900 backdrop-blur-xs
          transform-[max-height] duration-300 ease-in-out
          ${openMenuMobile ? 'max-h-48' : 'max-h-16'}`}
      >
        <div className="flex justify-between items-center px-4 py-4">
          <img src={logoBlack} alt="logo" className="w-14 h-8" />

          <button
            className="sm:hidden"
            aria-label="Open menu"
            onClick={() => setOpenMenuMobile((prev) => !prev)}
          >
            {openMenuMobile ? <RiMenu3Fill className="w-6 h-6" /> : <RiMenuFill className="w-6 h-6" />}
          </button>
          <DesktopMenu />
        </div>

        <MobileMenu open={openMenuMobile} />
      </header>
    </>
  );
};
