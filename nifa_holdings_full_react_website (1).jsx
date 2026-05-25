export default function NifaHoldingsWebsite() {
  const services = [
    {
      title: "Mechanical Engineering",
      description:
        "Mechanical maintenance support, fabrication assistance, shutdown support, and industrial engineering solutions.",
      icon: "⚙️",
    },
    {
      title: "Recruitment & Labour",
      description:
        "Recruitment of artisans, welders, boilermakers, fitters, semi-skilled labourers, and general workers.",
      icon: "👷",
    },
    {
      title: "Scrap Metal Removal",
      description:
        "Professional scrap metal collection, industrial site clean-ups, and waste removal services.",
      icon: "♻️",
    },
    {
      title: "Industrial Cleaning",
      description:
        "Factory cleaning, workshop maintenance, industrial housekeeping, and post-project clean-ups.",
      icon: "🧹",
    },
    {
      title: "Logistics & Transport",
      description:
        "Reliable transport and logistics support for industrial and engineering operations.",
      icon: "🚛",
    },
    {
      title: "Engineering Projects",
      description:
        "Professional support for engineering projects, plant operations, and industrial maintenance work.",
      icon: "🏗️",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Navigation */}
      <nav className="bg-gray-900 text-white px-6 py-4 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-wide">Nifa Holdings</h1>
            <p className="text-sm text-gray-300">Industrial & Engineering Solutions</p>
          </div>

          <div className="hidden md:flex gap-6 text-sm uppercase tracking-wide">
            <a href="#home" className="hover:text-gray-300">Home</a>
            <a href="#about" className="hover:text-gray-300">About</a>
            <a href="#services" className="hover:text-gray-300">Services</a>
            <a href="#recruitment" className="hover:text-gray-300">Recruitment</a>
            <a href="#contact" className="hover:text-gray-300">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative py-24 px-6 overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1600&auto=format&fit=crop')",
          }}
        />

        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-gray-900 text-white px-4 py-2 rounded-full text-sm mb-6 shadow-md">
              ⚙️ Engineering • Logistics • Industrial Services
            </div>

            <h2 className="text-5xl font-extrabold leading-tight mb-6 text-white">
              Building Industry Through Engineering Excellence
            </h2>

            <p className="text-lg text-gray-200 mb-8 leading-relaxed">
              Nifa Holdings provides professional industrial and engineering
              services including recruitment of artisans and labourers,
              engineering projects, scrap metal removal, industrial cleaning,
              logistics, and transport solutions across South Africa.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="bg-gray-900 text-white px-8 py-4 rounded-2xl shadow-lg hover:scale-105 transition"
              >
                Request A Quote
              </a>

              <a
                href="tel:0728044570"
                className="border border-gray-900 px-8 py-4 rounded-2xl hover:bg-gray-100 transition"
              >
                Call Us
              </a>
            </div>
          </div>

          <div className="bg-gray-200 rounded-3xl p-10 shadow-2xl border border-gray-300">
            <div className="grid grid-cols-2 gap-6 text-center">
              <div className="bg-white rounded-2xl p-6 shadow-md">
                <div className="text-5xl mb-4">⚙️</div>
                <h3 className="font-bold">Engineering</h3>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-md">
                <div className="text-5xl mb-4">🏗️</div>
                <h3 className="font-bold">Projects</h3>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-md">
                <div className="text-5xl mb-4">👷</div>
                <h3 className="font-bold">Recruitment</h3>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-md">
                <div className="text-5xl mb-4">🚛</div>
                <h3 className="font-bold">Transport</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto mb-16">
          <img
            src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1400&auto=format&fit=crop"
            alt="Engineering team"
            className="w-full h-[400px] object-cover rounded-3xl shadow-2xl"
          />
        </div>
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-gray-900">About Nifa Holdings</h2>

          <p className="text-lg text-gray-600 leading-relaxed max-w-4xl mx-auto">
            Nifa Holdings is a proudly South African industrial and engineering
            company delivering reliable engineering support, labour recruitment,
            logistics, industrial cleaning, and scrap metal removal services.
            We focus on professional workmanship, safety, and dependable service
            delivery for industrial and engineering operations.
          </p>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-6 bg-gray-100">
        <div className="max-w-7xl mx-auto mb-16 grid md:grid-cols-3 gap-6">
          <img
            src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=1200&auto=format&fit=crop"
            alt="Mechanical engineering"
            className="rounded-3xl shadow-xl h-72 w-full object-cover"
          />

          <img
            src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=1200&auto=format&fit=crop"
            alt="Industrial cleaning"
            className="rounded-3xl shadow-xl h-72 w-full object-cover"
          />

          <img
            src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop"
            alt="Engineering workforce"
            className="rounded-3xl shadow-xl h-72 w-full object-cover"
          />

        </div>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-gray-600 text-lg">
              Professional industrial and engineering support services.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition duration-300 border border-gray-200"
              >
                <div className="text-5xl mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">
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

      {/* Recruitment */}
      <section id="recruitment" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto mb-16">
          <img
            src="https://images.unsplash.com/photo-1565008447742-97f6f38c985c?q=80&w=1400&auto=format&fit=crop"
            alt="Industrial workers"
            className="w-full h-[420px] object-cover rounded-3xl shadow-2xl"
          />
        </div>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 text-gray-900">
              Recruitment & Labour Solutions
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              We supply skilled artisans, semi-skilled labourers, and general
              workers to support industrial projects, plant shutdowns,
              engineering operations, and maintenance work.
            </p>

            <ul className="space-y-3 text-gray-700 text-lg">
              <li>✔ Welders</li>
              <li>✔ Boilermakers</li>
              <li>✔ Fitters</li>
              <li>✔ Mechanical Assistants</li>
              <li>✔ General Workers</li>
              <li>✔ Semi-skilled Labourers</li>
            </ul>
          </div>

          <div className="bg-gray-900 text-white p-10 rounded-3xl shadow-2xl">
            <h3 className="text-3xl font-bold mb-6">Why Choose Us?</h3>

            <div className="space-y-4 text-lg text-gray-300">
              <p>⚙️ Professional Engineering Support</p>
              <p>⚙️ Skilled Workforce</p>
              <p>⚙️ Reliable Logistics & Transport</p>
              <p>⚙️ Industrial Cleaning Solutions</p>
              <p>⚙️ Safety Focused Operations</p>
              <p>⚙️ Fast Response Times</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6 bg-gray-100">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-gray-900">
            Contact Nifa Holdings
          </h2>

          <p className="text-lg text-gray-600 mb-12">
            Contact us today for engineering support, labour solutions,
            logistics, transport, scrap metal removal, and industrial cleaning.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <div className="text-4xl mb-4">📞</div>
              <h3 className="font-bold text-xl mb-2">Phone</h3>
              <p className="text-gray-600">072 804 4570</p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <div className="text-4xl mb-4">✉️</div>
              <h3 className="font-bold text-xl mb-2">Email</h3>
              <p className="text-gray-600 break-all">
                nabeweyavaneeden@outlook.com
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg">
              <div className="text-4xl mb-4">📍</div>
              <h3 className="font-bold text-xl mb-2">Location</h3>
              <p className="text-gray-600">5 Church Street, Athlone 7764</p>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/27728044570"
              className="bg-green-600 text-white px-8 py-4 rounded-2xl shadow-lg hover:scale-105 transition"
            >
              WhatsApp Us
            </a>

            <a
              href="mailto:nabeweyavaneeden@outlook.com"
              className="bg-gray-900 text-white px-8 py-4 rounded-2xl shadow-lg hover:scale-105 transition"
            >
              Send Email
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-2">Nifa Holdings</h3>
          <p className="text-gray-400 mb-4">
            Industrial & Engineering Solutions
          </p>

          <p className="text-sm text-gray-500">
            © 2026 Nifa Holdings. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
