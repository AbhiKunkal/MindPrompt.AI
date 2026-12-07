import { assets } from "../assets/assets";
import { FileSearch, MessagesSquare, PenLine } from "lucide-react";

const Testimonial = () => {
  const testimonials = [
    {
      icon: FileSearch,
      name: "Apurv",
      title: "B.Tech student · Resume Review",
      content:
        "Ran my resume through it the night before a placement test. It caught that half my project points had no numbers in them. Fixed those, and the interviewer actually asked about one.",
      rating: 5,
    },
    {
      icon: MessagesSquare,
      name: "Aditya",
      title: "B.Tech student · Interview & HR Questions",
      content:
        "Uploaded my resume and got questions about my own projects, not the generic \"tell me about yourself\" list. Practised those for two evenings. A couple came up almost word for word.",
      rating: 5,
    },
    {
      icon: PenLine,
      name: "Himanshu",
      title: "B.Tech student · Write Article",
      content:
        "Mostly use it for the first draft of assignments and club write-ups. I still rewrite a lot, but starting from something beats a blank page at 1 AM.",
      rating: 4,
    },
  ];

  return (
    <div className="relative px-4 sm:px-20 xl:px-32 py-24">
      {/* Soft gradient background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-indigo-50/20 to-white">
        <div className="absolute top-10 left-10 w-[220px] h-[220px] bg-primary/10 rounded-full blur-3xl opacity-40" />
        <div className="absolute bottom-10 right-10 w-[220px] h-[220px] bg-pink-300/10 rounded-full blur-3xl opacity-40" />
      </div>

      {/* Section header */}
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-primary to-pink-500 bg-clip-text text-transparent">
          What Students Say
        </h2>
        <p className="text-gray-600 mt-4 text-base sm:text-lg">
          A few early users on how they use MindPromptAI for placements,
          interviews and college work.
        </p>
      </div>

      {/* Testimonials */}
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="p-8 rounded-2xl bg-white/70 shadow-md border border-gray-100 hover:shadow-lg hover:border-primary/20 
            hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
          >
            {/* Star rating */}
            <div className="flex items-center gap-1">
              {Array(5)
                .fill(0)
                .map((_, starIndex) => (
                  <img
                    key={starIndex}
                    src={
                      starIndex < testimonial.rating
                        ? assets.star_icon
                        : assets.star_dull_icon
                    }
                    className="w-4 h-4"
                    alt="star"
                  />
                ))}
            </div>

            {/* Review text */}
            <p className="text-gray-600 text-sm mt-5 mb-6 italic leading-relaxed">
              “{testimonial.content}”
            </p>

            <hr className="mb-6 border-gray-200" />

            {/* Reviewer info */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border border-gray-200 bg-gradient-to-br from-primary/10 to-pink-500/10 flex items-center justify-center">
                <testimonial.icon className="w-5 h-5 text-primary" />
              </div>
              <div className="text-sm text-gray-700">
                <h3 className="font-semibold">{testimonial.name}</h3>
                <p className="text-xs text-gray-500">{testimonial.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonial;
