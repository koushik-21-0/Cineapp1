import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-12 py-4 transition-all duration-300 ${
        isScrolled ? 'bg-black/95' : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="flex items-center gap-8">
        <h1 className="text-2xl md:text-3xl font-bold text-red-600 tracking-wider">
          CineApp
        </h1>
        <ul className="hidden md:flex items-center gap-6">
          <li>
            <a
              href="#"
              className="text-white hover:text-gray-300 transition-colors font-medium"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Movies
            </a>
          </li>
          <li>
            <a
              href="#"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Search
            </a>
          </li>
        </ul>
      </div>
      <div className="flex items-center gap-4">
        <button className="text-white hover:text-gray-300 transition-colors">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
