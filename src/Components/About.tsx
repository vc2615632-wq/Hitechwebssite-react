import AboutImage from "../assets/About section.png";

function About() {
  return (
    <section className="bg-[#f3f6fc] min-h-screen flex items-center px-6 py-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left Image (opposite of Hero) */}
        <div>
          <img
            src={AboutImage}
            alt="Industrial Air Compressor Service"
            className="w-full rounded-2xl object-cover"
          />
        </div>

        {/* Right Content */}
        <div>
          <p className="text-[#263f5f] font-semibold text-md pl-5">About Us</p>

          <h1 className="text-4xl md:text-5xl font-extrabold text-[#24358b] leading-tight pl-5">
            About Hi-Tech
            <br />Air Technology
            <br />Pvt. Ltd.
          </h1>
          <p className="text-[#25384d] text-lg leading-8 max-w-xl pl-5">
            Hi-Tech Air Technology Pvt. Ltd. is an industrial air compressor service
            solution company providing reliable compressor servicing, AMC, spare
            parts, air dryer support and energy saving solutions.

            We focus on quality, commitment and fast response to keep your
            production running smoothly.
          </p>
        </div>

      </div>
    </section>
  );
}

export default About;