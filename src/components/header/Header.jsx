"use client";

import { useEffect, useState, useContext } from "react";
import classes from "./Header.module.css";
import { usePathname, Link } from "@/i18n/routing";
import { useLocale } from "next-intl";
import Image from "next/image";

import Nav from "./Nav";
import Action from "./Action/Action";
import HamMenu from "./HamMenu";
import GeneralContext from "@/store/general-ctx";

function Header() {
  const pathname = usePathname();
  const locale = useLocale();
  const { storeStayDetails } = useContext(GeneralContext);
  const [headerClasses, setHeaderClasses] = useState([classes.main]);
  const [hamMenuOpen, setHamMenuOpen] = useState(false);

  useEffect(() => {
    setHeaderClasses((prev) => {
      if (prev.length > 1) {
        return pathname === "/" ? [classes.main] : prev;
      }

      return pathname !== "/" ? [...prev, classes.scrolled] : prev;
    });

    // Add the scrolled class when the document is scrolled
    const handleScroll = () => {
      const isScrolled = window.scrollY > 100;

      if (isScrolled) {
        setHeaderClasses([classes.main, classes.scrolled]);
      } else if (pathname === "/") {
        setHeaderClasses([classes.main]);
      }
    };
    document.addEventListener("scroll", handleScroll);

    return () => document.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const handleToggleHamMenu = () => {
    setHamMenuOpen((prev) => !prev);
  };

  return (
    <>
      <header className={`${headerClasses.join(" ")} ${locale === 'ar' ? classes.rtl : classes.ltr}`}>
        {/* Logo positioned based on language */}
        <Link href="/" className={`${classes.logo} ${locale === 'ar' ? classes.logoRight : classes.logoLeft}`}
          onClick={() => {
            console.log('🔍 Logo clicked - starting cleanup...');
            
            try {
              // Clear storage
              if (typeof localStorage !== 'undefined') {
                localStorage.clear();
                console.log('✅ localStorage cleared');
              }
              if (typeof sessionStorage !== 'undefined') {
                sessionStorage.clear();
                console.log('✅ sessionStorage cleared');
              }
              
              // Clear stayDetails context
              if (storeStayDetails && typeof storeStayDetails === 'function') {
                storeStayDetails({
                  destination: 'Makkah',
                  checkIn: '',
                  checkOut: '',
                  nightsNumber: 1,
                  roomsGuests: { adults: 1, rooms: 1, children: 0, childrenAges: [] },
                });
                console.log('✅ stayDetails context cleared via context');
              } else {
                // Fallback: clear stayDetails from localStorage directly
                if (typeof localStorage !== 'undefined') {
                  localStorage.setItem('stayDetails', JSON.stringify({
                    destination: 'Makkah',
                    checkIn: '',
                    checkOut: '',
                    nightsNumber: 1,
                    roomsGuests: { adults: 1, rooms: 1, children: 0, childrenAges: [] },
                  }));
                  console.log('✅ stayDetails cleared via localStorage fallback');
                }
                console.log('❌ storeStayDetails not available, used fallback');
              }
              
              console.log('🧹 Logo clicked - all data cleared');
              
            } catch (error) {
              console.log('❌ Error during cleanup:', error);
            }
          }}
        >
          <Image
            src={`/icons/logo-beg${
              headerClasses.length > 1 ? "-colored" : ""
            }.svg`}
            alt="logo"
            width="146"
            height="51"
          />
        </Link>

        <Link href="/" className={`${classes.responsiveLogo} ${locale === 'ar' ? classes.logoRight : classes.logoLeft}`}
          onClick={() => {
            console.log('🔍 Responsive logo clicked - starting cleanup...');
            
            try {
              // Clear storage
              if (typeof localStorage !== 'undefined') {
                localStorage.clear();
                console.log('✅ localStorage cleared');
              }
              if (typeof sessionStorage !== 'undefined') {
                sessionStorage.clear();
                console.log('✅ sessionStorage cleared');
              }
              
              // Clear stayDetails context
              if (storeStayDetails && typeof storeStayDetails === 'function') {
                storeStayDetails({
                  destination: 'Makkah',
                  checkIn: '',
                  checkOut: '',
                  nightsNumber: 1,
                  roomsGuests: { adults: 1, rooms: 1, children: 0, childrenAges: [] },
                });
                console.log('✅ stayDetails context cleared via context');
              } else {
                // Fallback: clear stayDetails from localStorage directly
                if (typeof localStorage !== 'undefined') {
                  localStorage.setItem('stayDetails', JSON.stringify({
                    destination: 'Makkah',
                    checkIn: '',
                    checkOut: '',
                    nightsNumber: 1,
                    roomsGuests: { adults: 1, rooms: 1, children: 0, childrenAges: [] },
                  }));
                  console.log('✅ stayDetails cleared via localStorage fallback');
                }
                console.log('❌ storeStayDetails not available, used fallback');
              }
              
              console.log('🧹 Responsive logo clicked - all data cleared');
              
            } catch (error) {
              console.log('❌ Error during cleanup:', error);
            }
          }}
        >
          <Image
            src={"/icons/logo-beg-colored.svg"}
            alt="logo"
            width="146"
            height="51"
          />
        </Link>

        {/* Navigation in center */}
        <Nav dark={headerClasses.length > 1} />

        {/* Actions space - now empty since language switcher moved to nav */}
        <div className={classes.actionSpace}></div>

        <div className={classes.hamburgerIcon} onClick={handleToggleHamMenu}>
          <Image
            src="/icons/hamburger.svg"
            alt="hamburger icon"
            width="24"
            height="24"
          />
        </div>

        <HamMenu show={hamMenuOpen} onClose={handleToggleHamMenu} />
      </header>
    </>
  );
}

export default Header;