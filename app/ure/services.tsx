import { Home, Wrench, Shield, Hammer } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Home,
      title: "New Roof Installation",
      description: "Complete roof installation with premium materials and expert craftsmanship for lasting protection and peace of mind."
    },
    {
      icon: Wrench,
      title: "Roof Repair",
      description: "Fast and reliable repairs for leaks, damaged shingles, and storm damage to keep your home safe and secure."
    },
    {
      icon: Shield,
      title: "Roof Replacement",
      description: "Full roof replacement with comprehensive warranty coverage on materials and labor for complete protection."
    },
    {
      icon: Hammer,
      title: "Maintenance & Inspection",
      description: "Regular maintenance and thorough inspections to extend your roof's lifespan and prevent costly future issues."
    }
  ];

  return (
    <section id="services" className="py-12 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 md:mb-12 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e1e1e] mb-3 md:mb-4">
            Our Roofing Services
          </h2>
          <p className="text-slate-600 text-base md:text-lg leading-relaxed">
            Comprehensive roofing solutions tailored to protect your home. From installation to maintenance, we have got you covered.
          </p>
        </div>

        <div className="md:hidden">
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-4">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div 
                  key={index}
                  className="group bg-white rounded-xl p-5 border border-slate-200 hover:border-sky-300 hover:shadow-lg transition-all duration-300 shrink-0 w-[280px] snap-start"
                >
                  <div className="w-12 h-12 bg-sky-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-sky-100 transition-colors duration-300">
                    <Icon className="w-6 h-6 text-sky-600" />
                  </div>
                  
                  <h3 className="text-[#1e1e1e] font-bold text-lg mb-2 group-hover:text-sky-600 transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-slate-600 leading-relaxed text-sm">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index}
                className="group bg-white rounded-xl p-6 lg:p-8 border border-slate-200 hover:border-sky-300 hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="w-14 h-14 bg-sky-50 rounded-xl flex items-center justify-center mb-5 group-hover:bg-sky-100 transition-colors duration-300">
                  <Icon className="w-7 h-7 text-sky-600" />
                </div>
                
                <h3 className="text-[#1e1e1e] font-bold text-xl mb-3 group-hover:text-sky-600 transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-slate-600 leading-relaxed text-sm lg:text-base grow">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
