const Footer = () => {
  return (
    <footer className="bg-white border-t">
      <div className="max-w-7xl mx-auto px-6 py-8 text-center">

        <h3 className="text-lg font-bold text-primary">
          Successkayt Global Concept Ltd
        </h3>

        <p className="text-sm text-gray-600 mt-2">
          Transforming businesses through innovation, sustainability, and excellence.
        </p>

        <p className="text-xs text-gray-400 mt-4">
          © {new Date().getFullYear()} Successkayt Global Concept Ltd. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;