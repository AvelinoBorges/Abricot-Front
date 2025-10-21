/**
 * Header - Design exato do Figma
 */

'use client';

import React from 'react';

const Header: React.FC = () => {
  return (
    <header 
      className="w-full bg-white border-b border-gray-100 shadow-sm"
      style={{
        height: '76px',
        padding: '8px 100px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '259px',
        boxShadow: '0px 4px 12px 1px rgba(0, 0, 0, 0.02)'
      }}
    >
      <div>Logo</div>
      <div>Navigation</div>
      <div>Avatar</div>
    </header>
  );
};

export default Header;
