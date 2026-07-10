import heroImage from "../assets/Header.png";

function Hero() {
  return (
    <section className="bg-[#f3f6fc] min-h-screen flex items-center px-6 py-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div>
          <p className="text-[#263f5f] font-semibold text-lg mb-6">
            Complete Industrial Air Solutions
          </p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#24358b] leading-tight mb-6">
            Industrial Air <br />
            Compressor Service <br />
            Solutions
          </h1>

          <p className="text-[#25384d] text-lg leading-8 max-w-xl mb-8">
            Hi-Tech Air Technology Pvt. Ltd. provides professional air compressor
            servicing, preventive maintenance, emergency breakdown support,
            genuine spare parts, AMC and energy saving solutions for factories
            and industries.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="tel:+919999999999"
              className="bg-[#26358b] text-white px-7 py-4 rounded-full font-bold hover:bg-[#1c286b] transition"
            >
              Call Now
            </a>

            <a
              href="https://wa.me/919999999999"
              target="_blank"
              className="bg-[#ffc400] text-black px-7 py-4 rounded-full font-bold hover:bg-[#e6b000] transition"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div>
          <img
            src={heroImage}
            alt="Industrial Air Compressor Service"
            className="w-full rounded-2xl object-cover"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;