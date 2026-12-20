import { Star } from 'lucide-react';
import Footer from './Footer';

export default function Testimonials() {
  const testimonialList = [
    {
    author: "Mr. Sanjiv Srivastava",
    // title: "Homeowner, Noida",
    quote:
      "I am writing this to you so that I can thank you for such a lovely interior décor and for renovating my house at South Extention-1, New Delhi so charmingly. All of my family members loved it. The whole theme, designs, color combinations were absolutely fantastic. Some great experiences, I would like to mention as openly listed to all of our concerns and provided various ideas and solutions for the project. Answered all of our design questions while implementing new ideas and layouts."
  },
  {
    author: "Dr. Abhimanyu Guha",
    // title: "Business Owner, Ahmedabad",
    quote:
      "Really thankful to Design Kreations. Understood our requirements well and executed the job timely. Did a great job with our apartment."
  },
  {
    author: "Mrs. Smita Srivastava",
    // title: "Villa Owner, Surat",
    quote:
      "Excellent work with a positive, professional attitude. Decent behaviour and dedicated execution yield nice results. We highly appreciate and recommend it."
  },
   {
    author: "Mr. A.K. Verma",
    // title: "Villa Owner, Surat",
    quote:
      "An excellent service provider, they are reliable as well very good interior designer. They done excellent job in my flat. Perhaps their ideas were such that nobody in greater Noida will have such excellent interiors in there flat."
  },
 {
    author: "Mr. Basker Karnick",
    // title: "Villa Owner, Surat",
    quote:
      "Work done as per specifications. Took interest out of the way. I would recommend strongly."
  },
   {
    author: "Ms. Komal Sharma",
    // title: "Villa Owner, Surat",
    quote:
      "I am very happy with the work and result. Everyone who comes home to know who did the fabulous job. They are fully dedicated and trust worthy. They never got irritated in the scenarios where we changed the requirements or had conflict of interests. Rather they were very supportive throughout and commendable. They are one you can have a life long tie up with. We are glad to have found them."
  }
  ];

  return (
    <><section id="testimonials" className="w-full bg-[#1a1814] text-[#D4D4CE] py-24 px-6 md:px-12 lg:px-24 border-t border-white/10">
          <div className="max-w-7xl mx-auto">

              {/* CENTER TOP HEADING BLOCK */}
              <div className="text-center mb-20">
                  <p className="text-[10px] md:text-xs tracking-[0.25em] text-[#E53935] uppercase font-sans font-semibold mb-2">
                      CLIENT VOICES
                  </p>
                  <h2 className="font-serif text-3xl md:text-5xl text-white font-light tracking-wide">
                      What our clients say
                  </h2>
              </div>

              {/* 3-COLUMN OUTLINED CARDS GRID */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {testimonialList.map((test, index) => (
                      <div
                          key={index}
                          className="p-8 md:p-10 bg-[#0C0C0B] border border-white/5 flex flex-col justify-between min-h-[340px] rounded-sm group hover:border-[#E53935]/20 transition-colors duration-500"
                      >
                          {/* TOP PORTION: STARS & TEXT */}
                          <div className="space-y-6">
                              <div className="flex text-[#E53935] space-x-1">
                                  {[...Array(5)].map((_, i) => (
                                      <Star key={i} size={11} fill="currentColor" stroke="none" />
                                  ))}
                              </div>

                              <p className="text-xs text-gray-300 italic leading-relaxed font-sans font-light">
                                  {test.quote}
                              </p>
                          </div>

                          {/* BOTTOM PORTION: SEPARATOR & PROFILE DETAILS */}
                          <div className="pt-6 mt-6 border-t border-white/5">
                              <h5 className="font-sans text-sm text-white font-medium tracking-wide">
                                  {test.author}
                              </h5>
                              {/* <p className="text-[10px] text-gray-500 font-sans tracking-wide mt-1">
                                  {test.title}
                              </p> */}
                          </div>

                      </div>
                  ))}
              </div>

          </div>
      </section><Footer /></>
  );
}
