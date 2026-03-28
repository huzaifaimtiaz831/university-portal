import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  const navLinkStyle = (path) => {
    return `px-4 py-2 rounded-md transition-all duration-300 ${
      location.pathname === path 
        ? 'bg-darkblue-400 text-black font-bold shadow-[0_0_15px_rgba(58,134,255,0.6)]' 
        : 'text-gray-300 hover:bg-darkblue-900 hover:text-white'
    }`;
  };

  return (
    <nav className="bg-darkblue-900 border-b border-darkblue-800 p-4 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-black tracking-wider text-white">
          UNI<span className="text-darkblue-400">PORTAL</span>
        </h1>
        <div className="flex space-x-2">
          <Link to="/" className={navLinkStyle('/')}>Directory</Link>
          <Link to="/profiles" className={navLinkStyle('/profiles')}>Profiles</Link>
          <Link to="/add" className={navLinkStyle('/add')}>+ Add Student</Link>
        </div>
      </div>
    </nav>
  );
}