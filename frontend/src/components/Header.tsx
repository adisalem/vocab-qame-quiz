import { Menu, X } from 'lucide-react';

interface HeaderProps {
  toggleMenu: () => void;
  isMenuOpen: boolean;
}

export const Header = ({ toggleMenu, isMenuOpen }: HeaderProps) => {
  return (
    <div className="fixed top-0 left-0 right-0 text-2xl py-3 flex justify-between items-center h-32 bg-sky-950 px-6 z-50">
      <button
        onClick={toggleMenu}
        className="text-white hover:bg-sky-800 p-2 rounded-lg transition-colors"
        aria-label="Toggle menu"
      >
        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      <h1 className="text-4xl font-bold text-white absolute left-1/2 transform -translate-x-1/2">
        English Vocabulary Quiz Game
      </h1>

      <div className="w-10"></div>
    </div>
  );
};