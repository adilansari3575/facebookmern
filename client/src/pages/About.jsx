import React, { useEffect, useRef } from "react";
import { Heart, ShieldCheck, Truck, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const heroRef = useRef(null);
  const cardsRef = useRef([]);
  const buttonRef = useRef(null);

  useEffect(() => {
    // Hero Text Continuous Animation
    const heroWords = heroRef.current.querySelectorAll("span");
    gsap.fromTo(
      heroWords,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.3,
        ease: "power1.out",
        repeat: -1,
        yoyo: true,
      }
    );

    // Scroll animation for cards
    cardsRef.current.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: i * 0.2,
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
          },
        }
      );
    });

    // Button glow animation
    gsap.fromTo(
      buttonRef.current,
      { boxShadow: "0px 0px 0px rgba(255,105,180,0)" },
      {
        boxShadow: "0px 0px 20px rgba(255,105,180,0.6)",
        repeat: -1,
        yoyo: true,
        duration: 1.5,
        ease: "power2.inOut",
      }
    );
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <header className="relative bg-gradient-to-r from-pink-500 to-red-500 text-white text-center py-20 mt-8">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1521335629791-ce4aec67dd47')] bg-cover bg-center"></div>
        <div className="relative z-10">
          <h1
            ref={heroRef}
            className="text-5xl md:text-6xl font-extrabold mb-4"
          >
            <span>Welcome to </span>
            <span className="text-yellow-300">Little</span>{" "}
            <span>Wonder</span>
          </h1>
          <p className="text-lg max-w-2xl mx-auto">
            Where fashion meets elegance, and every outfit tells a story.
          </p>
        </div>
      </header>

      {/* Our Story Timeline */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
          Our Journey
        </h2>
        <div className="grid gap-8 md:grid-cols-3 text-center">
          <div className="p-6 bg-white shadow rounded-xl hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-pink-600 mb-2">2020</h3>
            <p className="text-gray-600">
              Started as a small online boutique with a vision to make fashion fun & affordable.
            </p>
          </div>
          <div className="p-6 bg-white shadow rounded-xl hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-pink-600 mb-2">2022</h3>
            <p className="text-gray-600">
              Expanded to accessories & jewelry, loved by thousands of happy customers.
            </p>
          </div>
          <div className="p-6 bg-white shadow rounded-xl hover:shadow-lg transition">
            <h3 className="text-xl font-bold text-pink-600 mb-2">2025</h3>
            <p className="text-gray-600">
              Now a trusted fashion destination offering styles for everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              To inspire confidence and joy through fashion by providing trendy,
              high-quality, and affordable clothing & accessories for all.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Vision</h2>
            <p className="text-gray-600 leading-relaxed">
              To become a global fashion brand that empowers individuality while
              promoting sustainable and ethical practices.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section with Hover Tilt */}
      <section className="py-16 bg-pink-50">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
          Our Values
        </h2>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-4 max-w-6xl mx-auto px-6">
          {[
            { icon: Heart, title: "Passion", text: "We love what we do." },
            { icon: ShieldCheck, title: "Quality", text: "Strict quality checks." },
            { icon: Truck, title: "Reliability", text: "Fast & safe delivery." },
            { icon: Star, title: "Innovation", text: "Fresh styles every season." },
          ].map((val, i) => (
            <div
              key={i}
              ref={(el) => (cardsRef.current[i] = el)}
              className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow hover:shadow-xl transition-transform duration-300 transform hover:-translate-y-2"
              onMouseEnter={(e) =>
                gsap.to(e.currentTarget, { rotateY: 8, duration: 0.3 })
              }
              onMouseLeave={(e) =>
                gsap.to(e.currentTarget, { rotateY: 0, duration: 0.3 })
              }
            >
              <val.icon className="text-pink-600 mb-3" size={36} />
              <h3 className="font-bold text-lg mb-2">{val.title}</h3>
              <p className="text-gray-500">{val.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">Meet Our Team</h2>
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 text-center">
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-xl hover:-translate-y-2 transition transform duration-300">
            <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Founder" className="w-24 h-24 rounded-full mx-auto mb-4 shadow-md"/>
            <h3 className="font-bold text-lg">Sarah Khan</h3>
            <p className="text-gray-500">Founder & CEO</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-xl hover:-translate-y-2 transition transform duration-300">
            <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Designer" className="w-24 h-24 rounded-full mx-auto mb-4 shadow-md"/>
            <h3 className="font-bold text-lg">Rohan Mehta</h3>
            <p className="text-gray-500">Lead Designer</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-xl hover:-translate-y-2 transition transform duration-300">
            <img src="https://randomuser.me/api/portraits/women/12.jpg" alt="Marketing" className="w-24 h-24 rounded-full mx-auto mb-4 shadow-md"/>
            <h3 className="font-bold text-lg">Ananya Sharma</h3>
            <p className="text-gray-500">Marketing Head</p>
          </div>
        </div>
      </section>

      {/* Testimonials with Swiper */}
      <section className="bg-white py-16 shadow-inner">
               <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
          What Our Customers Say
        </h2>
        <div className="max-w-4xl mx-auto px-6">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            loop={true}
            className="w-full"
          >
            <SwiperSlide>
              <div className="p-8 bg-pink-50 rounded-xl shadow text-center">
                <p className="text-gray-600 mb-4 text-lg italic">
                  “Absolutely love the styles! Little Wonder has become my go-to store.”
                </p>
                <h3 className="font-bold text-pink-600">– Priya S.</h3>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="p-8 bg-pink-50 rounded-xl shadow text-center">
                <p className="text-gray-600 mb-4 text-lg italic">
                  “Quality is top-notch and delivery is super fast. Highly recommend!”
                </p>
                <h3 className="font-bold text-pink-600">– Aarav M.</h3>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="p-8 bg-pink-50 rounded-xl shadow text-center">
                <p className="text-gray-600 mb-4 text-lg italic">
                  “Trendy and affordable. I always get compliments when I wear Little Wonder.”
                </p>
                <h3 className="font-bold text-pink-600">– Neha K.</h3>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </section>

      {/* CTA */}
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Ready to shop your next favorite look?
        </h2>
        <Link to="/sale">
          <button
            ref={buttonRef}
            className="bg-gradient-to-r from-pink-600 to-red-500 text-white px-8 py-3 rounded-lg font-bold shadow-lg hover:from-pink-700 hover:to-red-600 transition"
          >
            Explore Sale
          </button>
        </Link>
      </div>
    </div>
  );
}
