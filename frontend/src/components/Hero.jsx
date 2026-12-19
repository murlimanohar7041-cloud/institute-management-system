import { useEffect, useState } from "react";

const slides = [
  {
    image: "/images/Coaching1.jpeg",
    title: "Learn Today, Lead Tomorrow.",
    subtitle: "सही शिक्षा, उज्ज्वल भविष्य।",
  },
  {
    image: "/images/Coaching2.jpeg",
    title: "Education Builds Success.",
    subtitle: "हर विद्यार्थी की सफलता हमारा लक्ष्य।",
  },
  {
    image: "/images/Coaching3.jpeg",
    title: "Dream Big, Study Hard.",
    subtitle: "आज की मेहनत, कल की सफलता।",
  },
  {
    image: "/images/Coaching4.jpg",
    title: "Knowledge Is Power.",
    subtitle: "बेहतर शिक्षा, बेहतर अवसर।",
  },
  {
    image: "/images/Coaching5.jpeg",
    title: "Your Future Starts Here.",
    subtitle: "सीखें, समझें और आगे बढ़ें।",
  },
];

function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((previous) => {
        let next;

        do {
          next = Math.floor(Math.random() * slides.length);
        } while (next === previous);

        return next;
      });
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <section className="hero-main relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-red-50">

      <div className="hero-container relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-2 lg:px-8">

        {/* LEFT CONTENT */}

        <div className="hero-content">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-red-600" />
            Admissions Open · Classes 9th to 12th
          </div>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-gray-950 sm:text-5xl lg:text-6xl">
            Learn Today.
            <span className="mt-2 block text-blue-700">
              Build Your Future.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
            Welcome to{" "}
            <strong className="text-gray-900">
              J. Solution Classes
            </strong>{" "}
            — Quality Education, Expert Guidance and Focused Academic Support
            for students of Class 9th to 12th.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">

            <a
              href="#admission"
              className="hero-button rounded-xl bg-red-600 px-6 py-3.5 font-bold text-white shadow-lg hover:-translate-y-1 hover:bg-red-700"
            >
              Admission Enquiry →
            </a>

            <a
              href="#classes"
              className="hero-button rounded-xl border-2 border-blue-700 bg-white px-6 py-3.5 font-bold text-blue-700 hover:-translate-y-1 hover:bg-blue-700 hover:text-white"
            >
              Explore Classes
            </a>

            <a
              href="/live-demo"
              className="hero-button rounded-xl bg-blue-700 px-6 py-3.5 font-bold text-white shadow-lg hover:-translate-y-1 hover:bg-blue-800"
            >
              🚀 Live Demo
            </a>

          </div>

          {/* STATISTICS */}

          <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-blue-100 pt-7">

            <div>
              <p className="text-xl font-extrabold text-blue-700 sm:text-2xl">
                9th–12th
              </p>
              <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                All Classes
              </p>
            </div>

            <div>
              <p className="text-xl font-extrabold text-blue-700 sm:text-2xl">
                4
              </p>
              <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                Branches
              </p>
            </div>

            <div>
              <p className="text-xl font-extrabold text-blue-700 sm:text-2xl">
                Science
              </p>
              <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                & Arts
              </p>
            </div>

          </div>

        </div>

        {/* RIGHT IMAGE SLIDER */}

        <div className="hero-slider-wrap relative mx-auto w-full max-w-xl">

          <div className="absolute -inset-3 rotate-2 rounded-[2rem] bg-gradient-to-br from-blue-600 via-blue-400 to-red-400 opacity-20 blur-sm" />

          <div className="hero-slider relative overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-2xl">

            <img
              key={slide.image}
              src={slide.image}
              alt="J. Solution Classes Coaching"
              className="hero-slider-image h-[340px] w-full object-cover sm:h-[440px] lg:h-[500px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-blue-950/10 to-transparent" />

            <div
              key={`caption-${current}`}
              className="hero-caption absolute bottom-0 left-0 right-0 p-6 text-white sm:p-8"
            >

              <span className="inline-block rounded-full bg-red-600 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                J. Solution Classes
              </span>

              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                {slide.title}
              </h2>

              <p className="mt-2 text-sm text-blue-50 sm:text-base">
                {slide.subtitle}
              </p>

            </div>

            {/* SLIDER INDICATORS */}

            <div className="absolute right-6 top-6 flex gap-2">
              {slides.map((item, index) => (
                <span
                  key={item.image}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    current === index
                      ? "w-7 bg-red-500"
                      : "w-2 bg-white/70"
                  }`}
                />
              ))}
            </div>

          </div>

          {/* FLOATING CARD */}

          <div className="hero-float-card hero-float-top absolute -left-3 top-8 rounded-2xl border border-blue-100 bg-white p-4 shadow-xl sm:-left-6 sm:p-5">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                📚
              </div>

              <div>
                <p className="text-sm font-extrabold text-gray-900">
                  Expert Guidance
                </p>
                <p className="text-xs text-gray-500">
                  Learn with Confidence
                </p>
              </div>

            </div>
          </div>

          <div className="hero-float-card hero-float-bottom absolute -bottom-5 right-3 rounded-2xl border border-red-100 bg-white p-4 shadow-xl sm:right-6 sm:p-5">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-100 text-2xl">
                🎯
              </div>

              <div>
                <p className="text-sm font-extrabold text-gray-900">
                  Classes 9th–12th
                </p>
                <p className="text-xs text-gray-500">
                  Science & Arts
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* ANIMATIONS */}

      <style>{`

        @keyframes imageEnter {
          from {
            opacity: 0;
            transform: scale(1.08);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes captionEnter {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes heroEnter {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes heroFloatTop {
  0%, 100% {
    transform: translate3d(0, 0, 0) rotate(0deg);
  }

  50% {
    transform: translate3d(0, -16px, 0) rotate(-1deg);
  }
}

@keyframes heroFloatBottom {
  0%, 100% {
    transform: translate3d(0, 0, 0) rotate(0deg);
  }

  50% {
    transform: translate3d(0, 14px, 0) rotate(1deg);
  }
}

.hero-float-card {
  will-change: transform;
}

.hero-float-top {
  animation: heroFloatTop 3.5s ease-in-out infinite;
}

.hero-float-bottom {
  animation: heroFloatBottom 4.2s ease-in-out infinite;
}

        .hero-content {
          animation: heroEnter 0.9s ease both;
        }

        .hero-slider-image {
          animation: imageEnter 1.1s ease both;
          transition: transform 0.5s ease;
        }

        .hero-slider:hover .hero-slider-image {
          transform: scale(1.04);
        }

        .hero-caption {
          animation: captionEnter 0.8s ease both;
        }

        .hero-button {
          transition: all 0.3s ease;
        }

        
        @media (max-width: 640px) {
          .hero-container {
            gap: 45px;
            padding-top: 45px;
            padding-bottom: 55px;
          }

          .hero-slider-wrap {
            margin-bottom: 15px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-content,
          .hero-slider-image,
          .hero-caption,
          .hero-float-card {
            animation: none !important;
          }
        }

      `}</style>

    </section>
  );
}

export default Hero;