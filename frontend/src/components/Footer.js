import React from 'react';

function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-3 mt-4">
      <small>© {new Date().getFullYear()} Real Trust. All rights reserved.</small>
    </footer>
  );
}

export default Footer;
