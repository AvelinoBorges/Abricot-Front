/**
 * Footer - Design exato do Figma
 */

'use client';

import Image from 'next/image';

export default function Footer() {
  return (
    <footer 
      className="w-full bg-white flex items-center justify-between"
      style={{
        width: '1440px',
        height: '68px',
        backgroundColor: '#FFFFFF'
      }}
    >
      {/* Logo */}
      <div 
        style={{
          marginLeft: '30px',
          marginTop: '28px',
          width: '101px',
          height: '12.86px'
        }}
      >
        <Image
          src="/images/logo.svg"
          alt="Abricot Logo"
          width={101}
          height={13}
          className="object-contain"
          style={{
            filter: 'brightness(0)' // Torna o logo preto
          }}
        />
      </div>

      {/* Copyright */}
      <div 
        style={{
          marginRight: '30px',
          marginTop: '24px',
          width: '99px',
          height: '19px'
        }}
      >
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
    </footer>
  );
}
