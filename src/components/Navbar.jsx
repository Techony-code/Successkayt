const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Text Logo */}
        <div className="text-xl font-extrabold text-primary">
          Successkayt
          <span className="block text-sm font-medium text-secondary">
            Global Concept Ltd
          </span>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex gap-8 text-sm font-medium text-secondary">
          <a href="#home" className="hover:text-primary transition">Home</a>
          <a href="#about" className="hover:text-primary transition">About</a>
          <a href="#services" className="hover:text-primary transition">Services</a>
          <a href="#partners" className="hover:text-primary transition">Partners</a>
          <a href="#contact" className="hover:text-primary transition">Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;  