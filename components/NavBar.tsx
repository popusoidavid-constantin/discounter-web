import { Store } from "lucide-react";

const NavBar = () => {
  return (
    <nav className="flex justify-between items-center py-6 px-8 max-w-7xl mx-auto bg-transparent">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center">
          <Store className="text-white" size={20} />
        </div>
        <span className="font-bold text-lg tracking-tight text-green-600">discounte</span>
      </div>
      <div className="hidden md:flex gap-8 font-medium text-gray-600">
        <a href="#" className="hover:text-green-500 transition">
          Despre Noi
        </a>
        <a href="#" className="hover:text-green-500 transition">
          Contact
        </a>
        <a href="#" className="hover:text-green-500 transition">
          Cariere
        </a>
        <a href="#" className="hover:text-green-500 transition border-b-2 border-green-500">
          Parteneri
        </a>
      </div>
    </nav>
  );
};

export default NavBar;
