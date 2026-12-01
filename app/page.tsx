
export default function Home() {
  const services = [
    {
      number: "01",
      title: "Website Design",
      description:
        "Distinctive, user-focused designs that reflect your business and make navigating your website effortless.",
    },
    {
      number: "02",
      title: "Website Development",
      description:
        "Responsive, reliable websites built with modern technologies and attention to performance, accessibility, and usability.",
    },
    {
      number: "03",
      title: "Redesign & Revamp",
      description:
        "Bring new life to an outdated website. Improve its appearance, structure, functionality, and overall experience.",
    },
    {
      number: "04",
      title: "E-commerce & Integrations",
      description:
        "Online stores, payment systems, booking tools, forms, and integrations that help your business operate effectively.",
    },
    {
      number: "05",
      title: "SEO & Optimization",
      description:
        "Technical and on-page improvements that make your website easier for search engines to understand and customers to discover.",
    },
    {
      number: "06",
      title: "Maintenance & Support",
      description:
        "Ongoing updates, troubleshooting, performance improvements, and practical support to keep your website running smoothly.",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Understand",
      description:
        "We learn about your business, your goals, and the people you want to reach.",
    },
    {
      number: "02",
      title: "Plan",
      description:
        "We establish the structure, functionality, and visual direction for your project.",
    },
    {
      number: "03",
      title: "Design & Build",
      description:
        "We bring everything together through thoughtful design and careful development.",
    },
    {
      number: "04",
      title: "Refine & Launch",
      description:
        "We test, refine, and prepare your website for launch, making sure everything works as intended.",
    },
    {
      number: "05",
      title: "Support",
      description:
        "We can continue helping you maintain and improve your website as your business evolves.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#F8F5EF] text-[#382A22]">
      {/* Navigation */}
      <header className="border-b border-[#382A22]/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-6 lg:px-12">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#72533F]/40 text-xl font-serif">
              C
            </div>
            <div>
              <div className="font-serif text-xl tracking-wide">
                Cedar Root
              </div>
              <div className="text-[10px] uppercase tracking-[0.25em] text-[#72533F]">
                Web Designs
              </div>
            </div>
          </a>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#72533F]">
            <a href="#services" className="transition hover:text-[#382A22]">
              Services
            </a>
            <a href="#approach" className="transition hover:text-[#382A22]">
              Our Approach
            </a>
            <a href="#about" className="transition hover:text-[#382A22]">
              About
            </a>
            <a
              href="#contact"
              className="rounded-full bg-[#382A22] px-5 py-3 text-[#F8F5EF] transition hover:bg-[#72533F]"
            >
              Get in Touch
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#E9E1D5]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-[1.3fr_0.7fr] lg:px-12 lg:py-36">
          <div>
            <p className="mb-7 text-xs font-semibold uppercase tracking-[0.3em] text-[#72533F]">
              Independent Web Design & Development
            </p>

            <h1 className="max-w-3xl font-serif text-5xl leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
              A better website starts with a thoughtful foundation.
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-[#72533F]">
              We design and build websites that help small businesses grow,
              connect with customers, and make a lasting impression.
            </p>

            <p className="mt-4 max-w-xl leading-7 text-[#72533F]">
              From complete website builds to thoughtful redesigns, we bring
              together purposeful design, dependable development, and
              attention to the details that matter.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#services"
                className="rounded-full border border-[#72533F]/40 px-8 py-4 text-sm font-medium transition hover:bg-[#F8F5EF]"
              >
                Explore Our Services
              </a>
            </div>
          </div>

          <div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center rounded-full border border-[#72533F]/25 p-8">
            <div className="absolute inset-5 rounded-full border border-[#72533F]/20" />
            <div className="absolute inset-12 rounded-full border border-[#72533F]/20" />
            <div className="relative flex h-48 w-48 items-center justify-center rounded-full bg-[#382A22] text-[#F8F5EF] shadow-xl sm:h-56 sm:w-56">
              <div className="text-center">
                <div className="font-serif text-7xl">C</div>
                <div className="mt-2 text-[9px] uppercase tracking-[0.3em]">
                  Rooted in Good Design
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section id="about" className="px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#68745C]">
              A foundation for growth
            </p>
            <h2 className="max-w-lg font-serif text-4xl leading-tight sm:text-5xl">
              Your business deserves a website that works as hard as you do.
            </h2>
          </div>

          <div className="space-y-6 text-lg leading-8 text-[#72533F]">
            <p>
              Your website is often the first interaction someone has with
              your business. It should communicate who you are, make a strong
              impression, and give visitors a clear reason to take the next
              step.
            </p>
            <p>
              At Cedar Root Web Designs, we create websites that balance
              visual character with practical functionality. Every project
              begins with understanding your business, your customers, and
              what you need your website to accomplish.
            </p>
            <p>
              Whether you&apos;re starting from scratch or ready to improve
              an existing site, we&apos;re here to help you build something
              better.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-[#382A22] px-6 py-24 text-[#F8F5EF] lg:px-12 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-2xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#C3AD96]">
              What We Do
            </p>
            <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
              Everything your website needs, under one roof.
            </h2>
            <p className="mt-6 leading-7 text-[#D2C5B8]">
              From the first concept to ongoing improvements, we offer
              practical digital services designed around your business.
            </p>
          </div>

          <div className="grid gap-x-12 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="border-t border-[#F8F5EF]/20 py-9"
              >
                <p className="mb-6 text-xs tracking-[0.2em] text-[#B9A28A]">
                  {service.number}
                </p>
                <h3 className="font-serif text-2xl">
                  {service.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#D2C5B8]">
                  {service.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 max-w-2xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#68745C]">
              Our Process
            </p>
            <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
              Thoughtful work. Solid foundations. Lasting results.
            </h2>
            <p className="mt-6 leading-7 text-[#72533F]">
              Good websites come from understanding the problem before
              building the solution. Our process keeps every project
              organized, collaborative, and focused.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((step) => (
              <article key={step.number} className="border-t border-[#72533F]/30 pt-6">
                <p className="mb-8 font-serif text-3xl text-[#A18B78]">
                  {step.number}
                </p>
                <h3 className="font-serif text-2xl">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#72533F]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-[#E9E1D5] px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#68745C]">
            Let's Get Started
          </p>
          <h2 className="font-serif text-4xl leading-tight sm:text-6xl">
            Ready to build something better?
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-[#72533F]">
            Whether you need a completely new website or want to bring new
            life to an existing one, we&apos;d be happy to hear about your
            project.
          </p>
          <p className="mt-4 text-[#72533F]">
            Let&apos;s talk about what you&apos;re building.
          </p>
          <a
            href="mailto:hello@cedarroot.net"
            className="mt-10 inline-block rounded-full bg-[#382A22] px-9 py-4 text-sm font-medium text-white transition hover:bg-[#72533F]"
          >
            Start a Conversation
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#382A22] px-6 py-12 text-[#F8F5EF] lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row">
          <div>
            <div className="font-serif text-2xl">Cedar Root</div>
            <div className="mt-1 text-[10px] uppercase tracking-[0.25em] text-[#C3AD96]">
              Web Designs
            </div>
            <p className="mt-5 text-sm text-[#D2C5B8]">
              Thoughtful websites. Solid foundations.
            </p>
          </div>

          <div className="flex flex-wrap items-start gap-x-8 gap-y-4 text-sm text-[#D2C5B8]">
            <a href="#" className="hover:text-white">Home</a>
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#approach" className="hover:text-white">Our Approach</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-white/15 pt-6 text-xs text-[#B9A28A]">
          © {new Date().getFullYear()} Cedar Root Web Designs. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
