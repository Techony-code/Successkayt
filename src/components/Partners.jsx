const partners = [
  "National Assembly",
  "Sweet Nutrition",
  "Lagos State Employment Trust Fund (LSETF)",
  "Bank of Industry (BOI)",
  "FairMoney",
  "UNILAG Consult",
  "Doyin Okupe",
  "Teku Charitable Foundation",
  "Vision Spring",
];

const Partners = () => {
  return (
    <section id="partners" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        <h2 className="text-3xl md:text-4xl font-extrabold text-secondary">
          Our <span className="text-primary">Partners & Collaborators</span>
        </h2>

        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          We work with reputable organizations and institutions to deliver
          impactful and world-class solutions.
        </p>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="bg-gray-50 p-6 rounded-xl text-sm font-medium text-secondary shadow-sm hover:shadow-md transition"
            >
              {partner}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Partners;