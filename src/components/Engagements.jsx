import agroImg from "../assets/agro.jpg";
import foodImg from "../assets/food.jpg";
import businessImg from "../assets/business.jpg";

const engagements = [
  {
    title: "Agro-Processing Project",
    description:
      "Value addition and processing solutions for agricultural products.",
    image: agroImg,
  },
  {
    title: "Food Processing Training",
    description:
      "Capacity-building training program focused on quality food production.",
    image: foodImg,
  },
  {
    title: "Business Development Workshop",
    description:
      "Strategic business growth and enterprise development workshop.",
    image: businessImg,
  },
];

const Engagements = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-3xl md:text-4xl font-extrabold text-secondary">
          Some of Our <span className="text-primary">Past Engagements</span>
        </h2>

        <div className="mt-12 grid md:grid-cols-3 gap-8">
          {engagements.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover"
              />

              {/* Content */}
              <div className="p-6 text-left">
                <h3 className="text-lg font-bold text-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Engagements;