import heroImage from "../../assets/hero-img.png";
import sunImage from "../../assets/sun.svg";
import moonImage from "../../assets/moon.svg";
import twitterIconDark from "../../assets/twitter-dark.svg";
import linkedInIconDark from "../../assets/linkedin-dark.svg";
import githubIconDark from "../../assets/github-dark.svg";
import twitterIconLight from "../../assets/twitter-light.svg";
import linkedInIconLight from "../../assets/linkedin-light.svg";
import githubIconLight from "../../assets/github-light.svg";
import CV from "../../assets/cv.pdf";

const Hero = ({ toggleTheme, darkMode }) => {
  const themeIcon = darkMode ? moonImage : sunImage;
  const twitterIcon = darkMode ? twitterIconDark : twitterIconLight;
  const githubIcon = darkMode ? githubIconDark : githubIconLight;
  const linkedInIcon = darkMode ? linkedInIconDark : linkedInIconLight;

  return (
    <section
      className="min-h-screen flex items-center flex-col md:flex-row-reverse md:justify-evenly justify-center  dark:text-white text-center space-y-6 md:space-y-0 max-w-7xl mx-auto px-4 py-8"
      id="hero"
    >
      <div className="p-2 border-6 border-dashed border-blue-500 rounded-full group">
        <div className="relative max-w-48 md:max-w-2xl aspect-square flex items-center justify-center group-hover:scale-120 transition-all duration-300">
          <img
            className="w-full h-auto object-cover rounded-full"
            src={heroImage}
            alt="Profile Image"
          />
          <button
            onClick={toggleTheme}
            className="absolute h-8 w-8 right-2 top-2 cursor-pointer bg-white/20 dark:bg-black/20 rounded-full p-1 hover:bg-white/30 dark:hover:bg-black/30 transition-colors"
            aria-label={
              darkMode ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            <img
              className="h-full w-full"
              src={themeIcon}
              alt={darkMode ? "Moon Icon" : "Sun Icon"}
            />
          </button>
        </div>
      </div>

      <div className="space-y-6 max-w-64 md:max-w-sm">
        <h1 className=" leading-[2.75rem]">
          Ritik
          <br />
          Roshan
        </h1>

        <h2 className=" dark:text-neutral-100 text-neutral-700 uppercase font-semibold">
          Frontend Developer
        </h2>

        <div className="flex items-center justify-center gap-6">
          <a
            className="h-8 w-8 hover:opacity-80 transition-opacity"
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
          >
            <img
              className="h-full w-full object-cover"
              src={linkedInIcon}
              alt="LinkedIn Icon"
            />
          </a>
          <a
            className="h-8 w-8 hover:opacity-80 transition-opacity"
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter Profile"
          >
            <img
              className="h-full w-full object-cover"
              src={twitterIcon}
              alt="Twitter Icon"
            />
          </a>
          <a
            className="h-8 w-8 hover:opacity-80 transition-opacity"
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
          >
            <img
              className="h-full w-full object-cover"
              src={githubIcon}
              alt="GitHub Icon"
            />
          </a>
        </div>

        <p className=" dark:text-neutral-300  text-neutral-500">
          With a passion for developing modern React web apps for commercial
          businesses
        </p>

        <a href={CV} download="Ritik_Roshan_Resume.pdf">
          <button className="bg-blue-500 hover:bg-blue-600 shadow-lg shadow-neutral-300 dark:shadow-none text-lg cursor-pointer text-white dark:bg-white dark:hover:bg-neutral-100 font-bold dark:text-neutral-700 px-6 py-3 rounded-2xl transition-colors">
            Resume
          </button>
        </a>
      </div>
    </section>
  );
};

export default Hero;
