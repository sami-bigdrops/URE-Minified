import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      text: "Excellent service from start to finish. The crew was professional, punctual, and the quality of work exceeded our expectations. We are very happy with our new roof!",
      name: "Sarah Johnson",
      location: "Austin, TX",
      rating: 5
    },
    {
      text: "From consultation to completion, the entire experience was seamless. They answered all our questions and completed the work efficiently. Highly recommend their services.",
      name: "Michael Chen",
      location: "Phoenix, AZ",
      rating: 5
    },
    {
      text: "We have been very pleased with our roof for over 3 years now. Great craftsmanship, fair pricing, and excellent customer service throughout the entire process.",
      name: "Emily Rodriguez",
      location: "Dallas, TX",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-12 md:py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 md:mb-12 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e1e1e] mb-3 md:mb-4">
            What Our Customers Say
          </h2>
          <p className="text-slate-600 text-base md:text-lg leading-relaxed">
            Real reviews from homeowners who trusted us with their roofing needs.
          </p>
        </div>

        <div className="md:hidden">
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-4">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="group bg-white rounded-xl p-6 border border-slate-200 hover:border-sky-300 hover:shadow-lg transition-all duration-300 shrink-0 w-[320px] snap-start flex flex-col"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-sky-600 text-sky-600" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-sky-600 ml-auto opacity-50" />
                </div>

                <p className="text-[#1e1e1e] mb-6 leading-relaxed text-sm grow">
                  &quot;{testimonial.text}&quot;
                </p>

                <div className="border-t border-slate-100 pt-4">
                  <div className="text-[#1e1e1e] font-semibold text-sm">{testimonial.name}</div>
                  <div className="text-slate-500 text-xs">{testimonial.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="group bg-white rounded-xl p-6 lg:p-8 border border-slate-200 hover:border-sky-300 hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="flex items-center gap-2 mb-5">
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-sky-600 text-sky-600" />
                  ))}
                </div>
                <Quote className="w-6 h-6 text-sky-600 ml-auto opacity-50" />
              </div>

              <p className="text-[#1e1e1e] mb-6 leading-relaxed text-sm lg:text-base grow">
                &quot;{testimonial.text}&quot;
              </p>

              <div className="border-t border-slate-100 pt-4">
                <div className="text-[#1e1e1e] font-semibold">{testimonial.name}</div>
                <div className="text-slate-500 text-sm">{testimonial.location}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 md:mt-16 text-center">
          <div className="inline-flex flex-row items-center gap-4 sm:gap-6 md:gap-8 bg-slate-50 rounded-xl px-4 sm:px-6 md:px-8 py-6 border border-slate-200 shadow-sm">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[#1e1e1e] mb-1">4.9/5</div>
              <div className="text-slate-600 text-xs sm:text-sm">Average Rating</div>
            </div>
            <div className="w-px h-12 bg-slate-200"></div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[#1e1e1e] mb-1">15,000+</div>
              <div className="text-slate-600 text-xs sm:text-sm">Projects Completed</div>
            </div>
            <div className="w-px h-12 bg-slate-200"></div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-[#1e1e1e] mb-1">98%</div>
              <div className="text-slate-600 text-xs sm:text-sm">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
