const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left */}
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-secondary">
            About <span className="text-primary">Successkayt</span>
          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed">
            Successkayt Global Concept Ltd is a multi-disciplinary organization
            passionate about transforming how businesses operate and thrive in
            today’s dynamic market. We deliver innovative, sustainable, and
            growth-driven solutions across multiple sectors.
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            Our approach combines industry expertise, strategic partnerships,
            and capacity-building initiatives to help organizations unlock new
            opportunities and achieve long-term success.
          </p>
        </div>

        {/* Right */}
        <div className="bg-gray-50 p-10 rounded-2xl shadow-sm">
          <h3 className="text-xl font-bold text-secondary mb-4">
            What We Stand For
          </h3>

          <ul className="space-y-4 text-gray-600">
            <li>✔ Innovation & Excellence</li>
            <li>✔ Sustainable Growth</li>
            <li>✔ Professional Integrity</li>
            <li>✔ Impact-Driven Solutions</li>
          </ul>
        </div>

      </div>
    </section>
  );
};

export default About;