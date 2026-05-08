import {NavLink} from "react-router-dom";
import Logo from "../assets/logo.mawazine.png";
export const Navbar = () => {
  return (
    <nav className="bg-purple-950 p-3 flex items-center justify-between">
      <img src={Logo} alt="Logo" className="h-18 w-24" />

      <ul className="flex gap-6 text-white items-center mr-10">
        <li><NavLink to="/" className={({isActive}) => isActive ? "bg-purple-900 rounded-full p-3 font-serif text-yellow-400 mb-6 [text-shadow:0_0_20px_rgba(168,85,247,0.8)] " : "hover:text-purple-300"}>Home</NavLink></li>
        <li><NavLink to="/programme" className={({isActive}) => isActive ? "bg-purple-900 rounded-full p-3 font-serif text-yellow-400 mb-6 [text-shadow:0_0_20px_rgba(168,85,247,0.8)] " : "hover:text-purple-300"}>Programme</NavLink></li>
        <li><NavLink to="/planning" className={({isActive}) => isActive ? "bg-purple-900 rounded-full p-3 font-serif text-yellow-400 mb-6 [text-shadow:0_0_20px_rgba(168,85,247,0.8)] " : "hover:text-purple-300"}>Planning</NavLink></li>
        <li><NavLink to="/passeport" className={({isActive}) => isActive ? "bg-purple-900 rounded-full p-3 font-serif text-yellow-400 mb-6 [text-shadow:0_0_20px_rgba(168,85,247,0.8)] " : "hover:text-purple-300"}>Passeport</NavLink></li>
      </ul>
    </nav>
  );
}