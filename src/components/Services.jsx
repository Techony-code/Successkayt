const services = [
  {
    title: "Agro Processing",
    description:
      "We add value to agricultural products by improving quality, marketability, and profitability."
  },
  {
    title: "Food Processing",
    description:
      "Our food processing solutions meet high-quality standards and support sustainable production."
  },
  {
    title: "Business Development",
    description:
      "We provide strategic guidance to help businesses grow, scale, and succeed in competitive markets."
  },
  {
    title: "Training & Facilitation",
    description:
      "We design and deliver customized training programs that empower individuals and organizations."
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        
        <h2 className="text-3xl md:text-4xl font-extrabold text-secondary text-center">
          Our <span className="text-primary">Core Services</span>
        </h2>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition"
            >
              <h3 className="text-xl font-bold text-primary mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;