import { FiMenu, FiX } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useEffect, useState } from "react";

export default function Navbar() {

  const [activeSection, setActiveSection] =  useState('');
const menuItems = [
  {id: 'about', title: 'About'},
  {id: 'work', title: 'Work'},
  {id: 'contact', title: 'Contact'},
  {id: 'skills', title: 'Skills'},
  {id: 'education', title: 'Education'},
  {id: 'experience', title: 'Experience'},
]
const [isOpen, setIsOpen] = useState(false);
const handleMenuItemClick = (sectionId) => {
  setActiveSection(sectionId);
setIsOpen(false); }
 
const [isScrolled, setIsScrolled] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    const scrollTop = window.scrollY > 50 }
window.addEventListener('scroll', handleScroll);
return () => window.removeEventListener('scroll', handleScroll);
  },[]);

  return (

    <nav className='fixed top-0 w-full z-50 transition duration-300 px-[7vw] md:px-[7vw] lg:px-[20vw]  
    ${isScrolled ? "bg-[#050414] bg-opacity-50 backdrop-blur-md shadow-md" : " bg-transparent"}'>
      <div className="text-white py-5 flex justify-between items-center">
      {/* logo */}
       <div className="text-lg font-semibold cursor-pointer"> 
        <span className='text-[#8245ec]'>&lt;</span>
        <span className='text-white'>TALHA</span>
        <span className='text-[#8245ec]'>/</span>
        <span className='text-white'>WAJID</span>
        <span className='text-[#8245ec]'>&gt;</span>

</div>

        {/* menu */}
        <ul className="hidden md:flex space-x-8 text-gray-300" >
          {menuItems.map((item) => (
            <li key={item.id} className={`cursor-pointer hover:text-[#8245ec] ${
                activeSection === item.id ? "text-[#8245ec]" : ""}`}>
              <button className="cursor-pointer"
              onClick={()=>handleMenuItemClick(item.id)}>
                {item.title}
              </button>
            </li>))}
        </ul>
{/* social media icons */}

<div className="hidden md:flex space-x-3">
  <a href="https://github.com/talha-hyphen"
    target="_blank" rel="noopener noreferrer"
    className="text-gray-300 hover:text-[#8245ec]">
      <FaGithub size={24} />
      </a>
</div>

<div className="hidden md:flex space-x-3">
  <a href="https://github.com/talha-hyphen"
    target="_blank" rel="noopener noreferrer"
    className="text-gray-300 hover:text-[#8245ec]">
      <FaLinkedin size={24} />
      </a>
</div>
      </div>
    </nav>
  )
}
