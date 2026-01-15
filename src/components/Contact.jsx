const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-3xl md:text-4xl font-extrabold">
          Let’s Work <span className="text-accent">Together</span>
        </h2>

        <p className="mt-4 text-gray-200 max-w-2xl mx-auto">
          Partner with Successkayt Global Concept Ltd to unlock new opportunities
          and achieve sustainable growth.
        </p>

        <form className="mt-10 max-w-xl mx-auto grid gap-6">
          <input
            type="text"
            placeholder="Your Name"
            className="p-4 rounded-lg text-secondary outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-4 rounded-lg text-secondary outline-none"
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            className="p-4 rounded-lg text-secondary outline-none"
          />

          <button
            type="submit"
            className="bg-accent text-secondary font-semibold py-4 rounded-lg hover:opacity-90 transition"
          >
            Send Message
          </button>
        </form>

      </div>
    </section>
  );
};

export default Contact;