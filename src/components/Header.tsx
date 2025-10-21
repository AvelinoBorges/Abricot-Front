'use client';

import { useAuth } from '@/contexts/AuthContext';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Header() {
  const { user } = useAuth();
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getInitials = (name?: string) => {
    if (!name) return 'AD';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Bloquear scroll quando menu estiver aberto
  useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }

    return () => {
      document.body.classList.remove('menu-open');
    };
  }, [isMenuOpen]);

  return (
    <>
      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div
          className="header-overlay"
          onClick={closeMenu}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 39,
            display: 'none'
          }}
        />
      )}

      <header 
        className="header-main w-full bg-white flex justify-center"
        style={{
          height: '94px',
          boxShadow: '0px 4px 12px 1px rgba(0, 0, 0, 0.02)',
          position: 'relative',
          zIndex: 50
        }}
      >
      <div
        className="header-container"
        style={{
          width: '100%',
          maxWidth: '1440px',
          padding: '8px 100px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        {/* Logo */}
        <div 
          className="header-logo"
          style={{
            width: '147px',
            height: '18.72px',
            flexShrink: 0,
            zIndex: 51
          }}
        >
          <Image
            src="/images/logo.svg"
            alt="Abricot Logo"
            width={147}
            height={18.72}
            className="object-contain"
            style={{
              width: '100%',
              height: 'auto'
            }}
          />
        </div>

        {/* Hamburger Menu Button - Mobile Only */}
        <button
          className="header-hamburger"
          onClick={toggleMenu}
          aria-label="Menu"
          style={{
            display: 'none',
            flexDirection: 'column',
            justifyContent: 'space-around',
            width: '32px',
            height: '32px',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: '4px',
            zIndex: 51
          }}
        >
          <div style={{
            width: '100%',
            height: '3px',
            backgroundColor: isMenuOpen ? '#D3590B' : '#1F1F1F',
            borderRadius: '2px',
            transition: 'all 0.3s',
            transform: isMenuOpen ? 'rotate(45deg) translateY(10px)' : 'none'
          }} />
          <div style={{
            width: '100%',
            height: '3px',
            backgroundColor: '#1F1F1F',
            borderRadius: '2px',
            transition: 'all 0.3s',
            opacity: isMenuOpen ? 0 : 1
          }} />
          <div style={{
            width: '100%',
            height: '3px',
            backgroundColor: isMenuOpen ? '#D3590B' : '#1F1F1F',
            borderRadius: '2px',
            transition: 'all 0.3s',
            transform: isMenuOpen ? 'rotate(-45deg) translateY(-10px)' : 'none'
          }} />
        </button>

        {/* Navigation Menu */}
        <div 
          className={`header-nav ${isMenuOpen ? 'menu-open' : ''}`}
          style={{
            display: 'flex',
            gap: '16px'
          }}
        >
          {/* Dashboard */}
          <Link
            href="/dashboard"
            onClick={closeMenu}
            className="header-nav-item flex items-center justify-center rounded-lg"
            style={{
              width: '248px',
              height: '78px',
              borderRadius: '10px',
              backgroundColor: pathname === '/dashboard' ? '#0F0F0F' : '#FFFFFF',
              color: pathname === '/dashboard' ? '#FFFFFF' : '#D3590B',
              gap: '16px',
              textDecoration: 'none',
              flexShrink: 0
            }}
          >
            <Image
              src="/icons/dashboard-icon.svg"
              alt="Dashboard"
              width={24}
              height={24}
              className="header-nav-icon"
              style={{
                filter: pathname === '/dashboard' ? 'none' : 'brightness(0) saturate(100%) invert(45%) sepia(89%) saturate(1733%) hue-rotate(0deg) brightness(94%) contrast(95%)'
              }}
            />
            <span 
              className="header-nav-text"
              style={{
                fontFamily: 'Inter',
                fontWeight: 400,
                fontSize: '16px',
                lineHeight: '1.2102272510528564em'
              }}
            >
              Tableau de bord
            </span>
          </Link>

          {/* Projets */}
          <Link
            href="/projects"
            onClick={closeMenu}
            className="header-nav-item flex items-center justify-center rounded-lg"
            style={{
              width: '248px',
              height: '78px',
              borderRadius: '10px',
              backgroundColor: pathname === '/projects' ? '#0F0F0F' : '#FFFFFF',
              color: pathname === '/projects' ? '#FFFFFF' : '#D3590B',
              gap: '16px',
              textDecoration: 'none',
              flexShrink: 0
            }}
          >
            <Image
              src="/icons/projects-white.svg"
              alt="Projets"
              width={29}
              height={23}
              className="header-nav-icon"
              style={{
                filter: pathname === '/projects' ? 'none' : 'brightness(0) saturate(100%) invert(45%) sepia(89%) saturate(1733%) hue-rotate(0deg) brightness(94%) contrast(95%)'
              }}
            />
            <span 
              className="header-nav-text"
              style={{
                fontFamily: 'Inter',
                fontWeight: 400,
                fontSize: '16px',
                lineHeight: '1.2102272510528564em'
              }}
            >
              Projets
            </span>
          </Link>
        </div>

        {/* User Avatar */}
        <Link 
          href="/account"
          onClick={closeMenu}
          className="header-avatar"
          style={{
            width: '65px',
            height: '65px',
            backgroundColor: pathname === '/account' ? '#D3590B' : '#FFE8D9',
            borderRadius: '32.5px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '21px 12px',
            textDecoration: 'none',
            cursor: 'pointer',
            zIndex: 51
          }}
        >
          <span 
            style={{
              fontFamily: 'Inter',
              fontWeight: 400,
              fontSize: '14px',
              lineHeight: '1.21',
              letterSpacing: '2%',
              textTransform: 'uppercase',
              color: pathname === '/account' ? '#FFFFFF' : '#0F0F0F'
            }}
          >
            {getInitials(user?.name)}
          </span>
        </Link>
      </div>
    </header>
    </>
  );
}
