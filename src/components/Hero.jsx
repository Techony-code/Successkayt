const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-20 bg-gradient-to-br from-secondary to-primary text-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Driving Growth Through <br />
            <span className="text-accent">Innovation & Excellence</span>
          </h1>

          <p className="mt-6 text-lg text-gray-200 max-w-xl">
            Successkayt Global Concept Ltd is committed to transforming businesses
            through agro-processing, food processing, business development, and
            capacity-building solutions.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="#contact"
              className="bg-accent text-secondary px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition"
            >
              Partner With Us
            </a>

            <a
              href="#services"
              className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-secondary transition"
            >
              Our Services
            </a>
          </div>
        </div>

        {/* Right Visual */}
        <div className="hidden md:flex justify-center">
          <div className="w-80 h-80 bg-white/10 rounded-3xl backdrop-blur flex items-center justify-center text-center px-6">
            <p className="text-lg font-medium">
              Empowering businesses with sustainable solutions that create real impact.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
