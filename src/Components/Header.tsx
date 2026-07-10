function Header() {
    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-white border-b border-black/10">
            <nav className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
                <a href="#home" className="text-2xl font-extrabold text-yellow-500 ">
                    Hi-Tech<span className="text-blue-900"> Air Technology</span>
                </a>

                <ul className="hidden md:flex gap-8 text-sm text-black text-extrabold ">
                    <li><a href="#home" className="hover:text-blue-900">Home</a></li>
                    <li><a href="#about" className="hover:text-blue-900">About me</a></li>
                    <li><a href="#Services" className="hover:text-blue-900">Services</a></li>
                    <li><a href="#AMC" className="hover:text-blue-900">AMC</a></li>
                    <li><a href="#SpareParts" className="hover:text-blue-900">Spare Parts</a></li>
                    <li><a href="#Contact" className="hover:text-blue-900">Contact</a></li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;
