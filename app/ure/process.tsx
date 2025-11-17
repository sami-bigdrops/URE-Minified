import { Phone, Calendar, ClipboardCheck, Hammer, CheckCircle2 } from "lucide-react";

export default function Process() {
  const steps = [
    {
      icon: Phone,
      title: "Contact Us",
      description: "Call or fill out our form to get started with your free consultation and quote."
    },
    {
      icon: Calendar,
      title: "Free Inspection",
      description: "We visit your property to assess your roofing needs at no cost to you."
    },
    {
      icon: ClipboardCheck,
      title: "Detailed Quote",
      description: "Receive a comprehensive, transparent quote with no hidden fees or surprises."
    },
    {
      icon: Hammer,
      title: "Professional Installation",
      description: "Our certified team completes the work efficiently using premium quality materials."
    },
    {
      icon: CheckCircle2,
      title: "Quality Assurance",
      description: "Final inspection and walkthrough to ensure your complete satisfaction."
    }
  ];

  return (
    <section id="process" className="py-12 md:py-20 bg-sky-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e1e1e] mb-3 md:mb-4">
            How It Works
          </h2>
          <p className="text-slate-600 text-lg">
            Our simple, proven 5-step process makes getting a new roof easy and stress-free.
          </p>
        </div>

        <div className="max-w-7xl mx-auto">
          {/* Desktop Timeline */}
          <div className="hidden md:grid md:grid-cols-5 gap-4 mb-12">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="absolute top-8 left-1/2 w-full h-0.5 bg-sky-200 z-0"></div>
                )}
                
                {/* Step Circle */}
                <div className="relative z-10 w-16 h-16 mx-auto bg-sky-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                
                {/* Step Number */}
                <div className="text-center mb-2">
                  <span className="inline-block px-3 py-1 bg-sky-100 text-sky-700 rounded-full text-sm">
                    Step {index + 1}
                  </span>
                </div>
                
                {/* Step Title */}
                <h3 className="text-center text-slate-900 font-bold">
                  {step.title}
                </h3>
              </div>
            ))}
          </div>

          {/* Descriptions */}
          <div className="hidden md:grid md:grid-cols-5 gap-4">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <p className="text-slate-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Mobile Timeline */}
          <div className="md:hidden space-y-6">
            {steps.map((step, index) => (
              <div key={index} className="relative pl-20">
                {/* Vertical Line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-8 top-16 bottom-0 w-0.5 bg-sky-200 -mb-6"></div>
                )}
                
                {/* Step Circle */}
                <div className="absolute left-0 top-0 w-16 h-16 bg-sky-600 rounded-full flex items-center justify-center shadow-lg">
                  <step.icon className="w-7 h-7 text-white" />
                </div>
                
                {/* Content */}
                <div>
                  <div className="mb-2">
                    <span className="inline-block px-3 py-1 bg-sky-100 text-sky-700 rounded-full text-xs">
                      Step {index + 1}
                    </span>
                  </div>
                  <h3 className="text-slate-900 text-lg font-bold mb-2">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
