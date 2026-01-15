const teamMembers = [
  {
    name: "Team Member Name",
    role: "Position / Role",
  },
  {
    name: "Team Member Name",
    role: "Position / Role",
  },
  {
    name: "Team Member Name",
    role: "Position / Role",
  },
];

const Team = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-3xl md:text-4xl font-extrabold text-secondary">
          Meet Our <span className="text-primary">Team</span>
        </h2>

        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Our team is made up of industry experts passionate about innovation,
          excellence, and delivering exceptional results.
        </p>

        <div className="mt-12 grid md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-gray-50 p-8 rounded-2xl shadow-sm hover:shadow-md transition"
            >
              <div className="w-24 h-24 mx-auto rounded-full bg-gray-200 mb-6 flex items-center justify-center text-gray-400">
                Photo
              </div>

              <h3 className="text-lg font-bold text-primary">
                {member.name}
              </h3>
              <p className="text-sm text-gray-600">
                {member.role}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Team;