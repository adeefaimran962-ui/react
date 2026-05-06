export default function Navbar() {
  return (
    <nav className="bg-secondary text-white h-[70px] flex items-center justify-between px-6 shadow-lg sticky top-0 z-50">

      {/* Logo */}
      <a href="/" className="text-2xl font-extrabold">
        Fit<span className="text-primary">Pro</span>
      </a>

      {/* Menu */}
      <ul className="hidden md:flex items-center gap-4">
        <li><a href="/" className="hover:text-primary">Home</a></li>
        <li><a href="/about" className="hover:text-primary">About</a></li>

        {/* Dropdown */}
        <li className="relative group">
          <span className="cursor-pointer">Programs ▾</span>

          <div className="absolute hidden group-hover:block bg-bgCard text-black top-10 rounded shadow-lg min-w-[160px]">
            <a href="/services" className="block px-4 py-2 hover:bg-gray-100">All Programs</a>
            <a href="/schedule" className="block px-4 py-2 hover:bg-gray-100">Schedule</a>
          </div>
        </li>

        <li><a href="/contact" className="hover:text-primary">Contact</a></li>
        <li><a href="/login" className="hover:text-primary">Login</a></li>

        {/* Button */}
        <li>
          <button className="bg-primary px-4 py-2 rounded hover:bg-accent">
            Join Now
          </button>
        </li>
      </ul>
    </nav>
  )
}