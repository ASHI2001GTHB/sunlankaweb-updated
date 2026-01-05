import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Home.css";
import RegistrationForm from "./RegistrationForm";
import { useTranslation } from "react-i18next";


const slides = [
  {
    text: "Empowering Skills, Shaping Futures. Your Journey to Excellence Begins Here.",
    bg: "/images/homes/slide3.jpg",
  },
  {
    text: "Get Hired in Japan with Our Trusted Training Programs.",
    bg: "/images/homes/slide1.jpg",
  },
  {
    text: "Train with Experts. Succeed Globally.",
    bg: "/images/homes/slide2.jpg",
  },
  {
    text: "Learn Today, Lead Tomorrow. Unlock International Career Opportunities.",
    bg: "/images/homes/slide4.jpg",
  },
  {
    text: "Master In-Demand Skills. Connect with Global Employers.",
    bg: "/images/homes/slide5.jpg",
  },
];

const Home = () => {

  const { t } = useTranslation();

  const [showPopup, setShowPopup] = useState(false);
  const [cachingHours, setCachingHours] = useState(0);
  const [recommendations, setRecommendations] = useState(0);
  const [successStories, setSuccessStories] = useState(0);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  const togglePopup = () => setShowPopup(!showPopup);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);

    const incrementValue = (setValue, targetValue) => {
      let currentValue = 0;
      const increment = targetValue / 100;
      const interval = setInterval(() => {
        currentValue += increment;
        if (currentValue >= targetValue) {
          setValue(targetValue);
          clearInterval(interval);
        } else {
          setValue(Math.ceil(currentValue));
        }
      }, 20);
    };

    incrementValue(setCachingHours, 1000);
    incrementValue(setRecommendations, 1500);
    incrementValue(setSuccessStories, 700);

    const animatedElements = document.querySelectorAll(
      ".animate-on-scroll, .animate-fade-in-left, .animate-fade-in-right, .animate-scale-up, .progress-item, .company-card, .mission-card, .job-container"
    );

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    animatedElements.forEach((el) => observer.observe(el));

    return () => {
      animatedElements.forEach((el) => observer.unobserve(el));
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 8000); // Slide changes every 5s
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {loading && (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <div className="loading-text">Loading...</div>
        </div>
      )}

      <div className="home">
        <div className="image-container slideshow">
          <div
            className="slide"
            style={{
              backgroundImage: `url(${slides[currentSlide].bg})`,
            }}
          >
            <div className="content">
              <h1>{slides[currentSlide].text}</h1>
              <button className="bt" onClick={togglePopup}>
                Apply Now
              </button>
            </div>
            <div className="dots">
              {slides.map((_, i) => (
                <span
                  key={i}
                  className={`dot ${i === currentSlide ? "active" : ""}`}
                  onClick={() => setCurrentSlide(i)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="progress-container animate-on-scroll">
          <div className="progress-item animate-fade-in-left" style={{ animationDelay: "0.2s" }}>
            <div className="icon-container">
              <i className="fas fa-university"></i>
            </div>
            <div className="content1">
              <h3>{cachingHours}</h3>
              <p>Coaching Hours</p>
            </div>
          </div>

          <div className="progress-item animate-fade-in-left" style={{ animationDelay: "0.4s" }}>
            <div className="icon-container">
              <i className="fas fa-graduation-cap"></i>
            </div>
            <div className="content1">
              <h3>{recommendations}+</h3>
              <p>Recommendations</p>
            </div>
          </div>

          <div className="progress-item animate-fade-in-left" style={{ animationDelay: "0.6s" }}>
            <div className="icon-container">
              <i className="fas fa-users"></i>
            </div>
            <div className="content1">
              <h3>{successStories}+</h3>
              <p>Success Stories</p>
            </div>
          </div>
        </div>

        {/* Black section with text after image slider starts here*/}

        <section className="academics animate-on-scroll">
          <h1>{t("home1")}</h1> {/*Your Trusted Partner in Japan Employment*/}
          <div className="job-container animate-scale-up">
            <div data-text="Agriculture" style={{ "--r": "5" }} className="glass">
              <svg viewBox="0 0 640 512" height="1em" xmlns="http://www.w3.org/2000/svg">
                <path d="M96 64c0-35.3 28.7-64 64-64L266.3 0c26.2 0 49.7 15.9 59.4 40.2L373.7 160 480 160l0-33.8c0-24.8 5.8-49.3 16.9-71.6l2.5-5c7.9-15.8 27.1-22.2 42.9-14.3s22.2 27.1 14.3 42.9l-2.5 5c-6.7 13.3-10.1 28-10.1 42.9l0 33.8 56 0c22.1 0 40 17.9 40 40l0 45.4c0 16.5-8.5 31.9-22.6 40.7l-43.3 27.1c-14.2-5.9-29.8-9.2-46.1-9.2c-39.3 0-74.1 18.9-96 48l-80 0c0 17.7-14.3 32-32 32l-8.2 0c-1.7 4.8-3.7 9.5-5.8 14.1l5.8 5.8c12.5 12.5 12.5 32.8 0 45.3l-22.6 22.6c-12.5 12.5-32.8 12.5-45.3 0l-5.8-5.8c-4.6 2.2-9.3 4.1-14.1 5.8l0 8.2c0 17.7-14.3 32-32 32l-32 0c-17.7 0-32-14.3-32-32l0-8.2c-4.8-1.7-9.5-3.7-14.1-5.8l-5.8 5.8c-12.5 12.5-12.5-32.8 0-45.3l22.6-22.6c9-9 21.9-11.5 33.1-7.6l0-.6 0-32 0-96zm170.3 0L160 64l0 96 32 0 112.7 0L266.3 64zM176 256a80 80 0 1 0 0 160 80 80 0 1 0 0-160zM528 448a24 24 0 1 0 0-48 24 24 0 1 0 0 48zm0 64c-48.6 0-88-39.4-88-88c0-29.8 14.8-56.1 37.4-72c14.3-10.1 31.8-16 50.6-16c2.7 0 5.3 .1 7.9 .3c44.9 4 80.1 41.7 80.1 87.7c0 48.6-39.4 88-88 88z"></path>
              </svg>
            </div>
            <div data-text="Building Cleaning" style={{ "--r": "-15" }} className="glass">
              <svg viewBox="0 0 576 512" height="1em" xmlns="http://www.w3.org/2000/svg">
                <path d="M566.6 54.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192-34.7-34.7c-4.2-4.2-10-6.6-16-6.6c-12.5 0-22.6 10.1-22.6 22.6l0 29.1L364.3 320l29.1 0c12.5 0 22.6-10.1 22.6-22.6c0-6-2.4-11.8-6.6-16l-34.7-34.7 192-192zM341.1 353.4L222.6 234.9c-42.7-3.7-85.2 11.7-115.8 42.3l-8 8C76.5 307.5 64 337.7 64 369.2c0 6.8 7.1 11.2 13.2 8.2l51.1-25.5c5-2.5 9.5 4.1 5.4 7.9L7.3 473.4C2.7 477.6 0 483.6 0 489.9C0 502.1 9.9 512 22.1 512l173.3 0c38.8 0 75.9-15.4 103.4-42.8c30.6-30.6 45.9-73.1 42.3-115.8z"></path>
              </svg>
            </div>
            <div data-text="Care Giver" style={{ "--r": "25" }} className="glass">
              <svg viewBox="0 0 448 512" height="1em" xmlns="http://www.w3.org/2000/svg">
                <path d="M224 0a80 80 0 1 1 0 160A80 80 0 1 1 224 0zM436.8 382.8L373.5 462c-16.6 20.7-46.8 24.1-67.5 7.5c-17.6-14.1-22.7-38.1-13.5-57.7l-.8-.1c-38.9-5.6-74.3-25.1-99.7-54.8l0-36.8c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 48c0 .8 0 1.6 .1 2.4l101.4 50.7c23.7 11.9 33.3 40.7 21.5 64.4s-40.7 33.3-64.4 21.5L27.2 427.3c-1.1-.5-2.2-1.1-3.3-1.7c-4.9-2.8-9.2-6.4-12.6-10.6c-4.6-5.4-7.8-11.7-9.6-18.4c-3.3-12-1.9-25.2 4.8-36.6c.6-1.1 1.3-2.2 2-3.2L75.6 256.1c26.7-40.1 71.7-64.1 119.8-64.1l75.2 0c46.5 0 90.1 22.5 117.2 60.3l50.7 70.9c2.2 3 4 6.1 5.5 9.4c2.9 6.7 4.3 13.8 4 20.8c-.3 10.6-4.2 21-11.2 29.4zM320 332a44 44 0 1 0 -88 0 44 44 0 1 0 88 0z"></path>
              </svg>
            </div>
            <div data-text="Food Service" style={{ "--r": "25" }} className="glass">
              <svg viewBox="0 0 448 512" height="1em" xmlns="http://www.w3.org/2000/svg">
                <path d="M416 0C400 0 288 32 288 176l0 112c0 35.3 28.7 64 64 64l32 0 0 128c0 17.7 14.3 32 32 32s32-14.3 32-32l0-128 0-112 0-208c0-17.7-14.3-32-32-32zM64 16C64 7.8 57.9 1 49.7 .1S34.2 4.6 32.4 12.5L2.1 148.8C.7 155.1 0 161.5 0 167.9c0 45.9 35.1 83.6 80 87.7L80 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-224.4c44.9-4.1 80-41.8 80-87.7c0-6.4-.7-12.8-2.1-19.1L191.6 12.5c-1.8-8-9.3-13.3-17.4-12.4S160 7.8 160 16l0 134.2c0 5.4-4.4 9.8-9.8 9.8c-5.1 0-9.3-3.9-9.8-9L127.9 14.6C127.2 6.3 120.3 0 112 0s-15.2 6.3-15.9 14.6L83.7 151c-.5 5.1-4.7 9-9.8 9c-5.4 0-9.8-4.4-9.8-9.8L64 16zm48.3 152l-.3 0-.3 0 .3-.7 .3 .7z"></path>
              </svg>
            </div>
            <div data-text="Ground Handling" style={{ "--r": "25" }} className="glass">
              <svg viewBox="0 0 640 512" height="1em" xmlns="http://www.w3.org/2000/svg">
                <path d="M381 114.9L186.1 41.8c-16.7-6.2-35.2-5.3-51.1 2.7L89.1 67.4C78 73 77.2 88.5 87.6 95.2l146.9 94.5L136 240 77.8 214.1c-8.7-3.9-18.8-3.7-27.3 .6L18.3 230.8c-9.3 4.7-11.8 16.8-5 24.7l73.1 85.3c6.1 7.1 15 11.2 24.3 11.2l137.7 0c5 0 9.9-1.2 14.3-3.4L535.6 212.2c46.5-23.3 82.5-63.3 100.8-112C645.9 75 627.2 48 600.2 48l-57.4 0c-20.2 0-40.2 4.8-58.2 14L381 114.9zM0 480c0 17.7 14.3 32 32 32l576 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 448c-17.7 0-32 14.3-32 32z"></path>
              </svg>
            </div>
            <div data-text="Driving - Heavy Vehicles" style={{ "--r": "25" }} className="glass">
              <svg viewBox="0 0 640 512" height="1em" xmlns="http://www.w3.org/2000/svg">
                <path d="M48 0C21.5 0 0 21.5 0 48L0 368c0 26.5 21.5 48 48 48l16 0c0 53 43 96 96 96s96-43 96-96l128 0c0 53 43 96 96 96s96-43 96-96l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-64 0-32 0-18.7c0-17-6.7-33.3-18.7-45.3L512 114.7c-12-12-28.3-18.7-45.3-18.7L416 96l0-48c0-26.5-21.5-48-48-48L48 0zM416 160l50.7 0L544 237.3l0 18.7-128 0 0-96zM112 416a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zm368-48a48 48 0 1 1 0 96 48 48 0 1 1 0-96z"></path>
              </svg>
            </div>
          </div>
          <p>
            Discover exceptional vocational training at our institute, designed to prepare you for employment
            opportunities in Japan. From industry-leading programs to expert guidance and personalized support, we are
            committed to elevating your career journey.
          </p>
          <div className="academics-buttons">
            <Link to="/academic" className="btn job-button">
              JOB OPPORTUNITIES
            </Link>
            <Link to="/academic" className="btn jlang-button">
              MORE DETAILS
            </Link>
          </div>
        </section>

        {/* Affiliated Company Section */}
        <div className="artifact animate-on-scroll affiliated-companies-row">
          <h4>{t("home2")}{/*Affiliated Company*/}</h4>
          <div className="company-container">
            <div className="company-card animate-fade-in-left" style={{ animationDelay: "0.2s" }}>
              <img src="./images/homes/sun.jpg" alt="Sun Lanka" className="company-image" />
              <p>
                <b>Sun Lanka Vocational</b><br />Dedicated to excellence in language education, language training, and
                skill development. Our team is committed to nurturing a learning environment that actively supports
                personal growth.
              </p>
            </div>

            <div className="company-card animate-fade-in-right" style={{ animationDelay: "0.4s" }}>
              <img src="./images/homes/kyo.jpg" alt="Kyoudai Lanka" className="company-image" />
              <p>
                <b>Kyoudai Lanka International</b><br /> Established in 2021, is on a mission to empower individuals with the skills
                and knowledge they need to excel in the global workforce and a trusted centre for vocational training
                and skill development for Japan Employment.
              </p>
            </div>
          </div>
        </div>

        {/* Vision and Mission Section */}
        <div className="second-container">
          <div className="mission-container animate-on-scroll">
            <div className="mission-card animate-fade-in-left" style={{ animationDelay: "0.2s" }} id="overlay-card">
              <h4>{t("home3")}{/**/}</h4>
              <div className="vision-image">
                <img src="./images/homes/vision.gif" className="himg" alt="Vision" />
              </div>
              <p>{t("home4")}
                {/*"Empowering individuals with the skills, discipline, and innovation to excel in their chosen vocations,
                fostering a skilled workforce that contributes to Japan's cultural, technological, and economic
                advancement in a globalized world." */}
              </p>
            </div>

            <div className="mission-card animate-fade-in-right" style={{ animationDelay: "0.4s" }} id="text-card">
              <h4>{t("home5")}{/*Mission*/}</h4>
              <div className="vision-image">
                <img src="./images/homes/mission.gif" className="himg" alt="Mission" />
              </div>
              <p>{t("home6")}
                {/*} "To provide high-quality, industry-relevant vocational education and training grounded in Japanese
                values of craftsmanship, precision, and lifelong learning. We aim to cultivate technical expertise,
                critical thinking, and adaptability, ensuring our graduates are equipped to meet the demands of modern
                industries while preserving traditional skills and knowledge." */}
              </p>
            </div>
          </div>
        </div>

        {showPopup && <RegistrationForm onClose={togglePopup} />}

        {loading && (
          <div className="loading-container">
            <div className="loading-orbit">
              <span className="loading-orbit-ring loading-orbit-ring--outer" />
              <span className="loading-orbit-ring loading-orbit-ring--inner" />
              <img
                src="favicon.png"
                alt="Sun Lanka sunflower"
                className="loading-sunflower"
              />
            </div>
            <div className="loading-text">Preparing your experience…</div>
          </div>
        )}
      </div>
    </>
  )
}

export default Home
