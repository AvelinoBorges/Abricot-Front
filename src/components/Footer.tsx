'use client';

import Image from 'next/image';

export default function Footer() {
  return (
    <footer 
      className="w-full bg-white flex justify-center"
      style={{
        height: '68px',
        boxShadow: '0px -4px 12px 1px rgba(0, 0, 0, 0.02)'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '1440px',
          padding: '0 30px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        {/* Logo */}
        <div>
          <Image
            src="/images/logo-black.svg"
            alt="Abricot Logo"
            width={101}
            height={12.86}
            className="object-contain"
          />
        </div>
        
        {/* Copyright */}
        <div>
          <span 
            style={{
              fontFamily: 'Inter',
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: '1.21',
              color: '#000000'
            }}
          >
            Abricot 2025
          </span>
        </div>
      </div>
    </footer>
  );
}
