import { Users, Award, TrendingUp } from "lucide-react";

export default function Stats() {
  const stats = [
    {
      icon: Users,
      number: "12,000+",
      label: "Satisfied Homeowners",
      description: "Trusted by families across America"
    },
    {
      icon: TrendingUp,
      number: "20+",
      label: "Years Experience",
      description: "Expert craftsmanship you can trust"
    },
    {
      icon: Award,
      number: "98%",
      label: "Customer Satisfaction",
      description: "Rated excellent by our clients"
    },
  ];

  return (
    <section className="py-16 md:py-20 bg-slate-50 border-y border-slate-200">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e1e1e] mb-3">
            Trusted by Homeowners Nationwide
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Our commitment to quality and customer satisfaction speaks for itself
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={index} 
                className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-sky-50 rounded-lg flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-sky-600" />
                  </div>
                  <div className="flex-1">
                    <div className="text-3xl md:text-4xl font-bold text-[#1e1e1e] mb-1">
                      {stat.number}
                    </div>
                    <div className="text-[#1e1e1e] font-semibold text-base mb-1">
                      {stat.label}
                    </div>
                    <div className="text-slate-500 text-sm">
                      {stat.description}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}