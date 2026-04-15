import styles from "./AboutUsPage.module.css";

// 🧑🏽‍🚀 Task - Week 1
// After you are finished with creating the page, move the OurValues, OurCrew, OurPartners components into their own files in this folder.
// Import and use the components from the newly created files.

const OurValues = () => {
  // 🧑🏽‍🚀 Task - Week 1
  // Create the "Our Values" section.
  // Use the descriptions provided in /src/pages/AboutUsPage/README.md.
  // Some inspiration ideas can be found in /data/inspiration_about_us.
  return (
    <div className={styles.valuesContainer}>
      
      <p className={styles.valuesSmallTitle}>OUR VALUES</p>
      <h2 className={styles.valuesTitle}>Rules to Live By</h2>

      
      <div className={styles.valuesGrid}>
        <div className={styles.valueItem}>
          <h1>01</h1>
          <h3>Exploration:</h3>
          <p>
            We are driven by a deep-seated desire to explore the unknown. We
            believe that the pursuit of discovery is at the heart of human
            nature, and we are committed to pushing the boundaries of what is
            possible.
          </p>
        </div>

        <div className={styles.valueItem}>
          <h1>02</h1>
          <h3>Innovation:</h3>
          <p>
            At Galactica, we prioritize cutting-edge technology and innovation.
            We are constantly evolving our spacecraft, safety protocols, and
            services to ensure that our travelers experience the most advanced
            and secure space journeys available.
          </p>
        </div>

        <div className={styles.valueItem}>
          <h1>03</h1>
          <h3>Sustainability:</h3>
          <p>
            We are committed to making space exploration sustainable for future
            generations. Our space missions are designed to minimize
            environmental impact, both on Earth and in space, and to foster a
            spirit of responsibility towards our universe.
          </p>
        </div>

        <div className={styles.valueItem}>
          <h1>04</h1>
          <h3>Community:</h3>
          <p>
            We believe in the power of collective exploration. Our journeys are
            not just about reaching new destinations; they are about building a
            community of space enthusiasts who share a passion for the stars.
          </p>
        </div>
      </div>
    </div>
  );
};

const OurCrew = () => {
  // 🧑🏽‍🚀 Task - Week 1
  // Create the "Our Crew section".
  // Use the descriptions provided in /src/pages/AboutUsPage/README.md.
  // Use the pictures from /public/crew.
  // Some inspiration ideas can be found in /data/inspiration_about_us.
  return (
    <div className={styles.crewContainer}>

      <p className={styles.crewSmallTitle}>OUR TEAM</p>
      <h2 className={styles.crewTitle}>Who we are</h2>

      <p className={styles.crewDescription}>
        Our crew is the heart and soul of Galactica. We are a diverse team of space explorers,
        engineers, and visionaries working together to make space travel accessible and exciting.
      </p>

      
      <div className={styles.crewGrid}>

        <div className={styles.crewCard}>
          <img src="public/crew/image-anousheh-ansari.png" alt="Sarah Vega" />
          <h3>Captain Sarah Vega</h3>
          <p>Mission Leader</p>
        </div>

        <div className={styles.crewCard}>
          <img src="public/crew/image-douglas-hurley.png" alt="Leo Redding" />
          <h3>Dr. Leo Redding</h3>
          <p>Chief Astrophysicist</p>
        </div>

        <div className={styles.crewCard}>
          <img src="public/crew/image-mark-shuttleworth.png" alt="Mark Shuttleworth" />
          <h3>Mark Shuttleworth</h3>
          <p>Chief Engineer</p>
        </div>

        <div className={styles.crewCard}>
          <img src="public/crew/image-victor-glover.png" alt="Alex Santos" />
          <h3>Alex Santos</h3>
          <p>Mission Specialist</p>
        </div>

      </div>
    </div>
  );
};


const OurPartners = () => {
  // 🧑🏽‍🚀 Task - Week 1
  // Create the "Our Partners section".
  // Use the descriptions provided in /src/pages/AboutUsPage/README.md.
  // Use the pictures from /public/business_partners.
  // Some inspiration ideas can be found in /data/inspiration_about_us.
  return (
    <div className={styles.partnersContainer}>
      <p className={styles.partnersText}>
        We collaborate with some of the most respected names in the space and
        technology industries to make every journey extraordinary.
      </p>

      <div className={styles.partnersGrid}>
        <img
          src="/business_partners/alphabet-logo.png"
          alt="Partner 1"
          width="120"
        />
        <img
          src="/business_partners/amazon_logo.png"
          alt="Partner 2"
          width="120"
        />
        <img
          src="/business_partners/CBC_Logo_White.png"
          alt="Partner 3"
          width="120"
        />
        <img
          src="/business_partners/nyu-logo.png"
          alt="Partner 4"
          width="120"
        />
        <img
          src="/business_partners/QueensLogo_white.png"
          alt="Partner 5"
          width="120"
        />
        <img
          src="/business_partners/samsung-logo.png"
          alt="Partner 6"
          width="120"
        />
        <img
          src="/business_partners/sodexo-logo.png"
          alt="Partner 6"
          width="120"
        />
      </div>
    </div>
  );
};

export const Crew = () => {
  return (
    <div className="fullBGpicture">
      <main className="mainContent">
        <h1>About us</h1>
        <section className="card">
          <h2>Our Values</h2>
          <OurValues />
        </section>
        <section className="card">
          <h2>The crew</h2>
          <OurCrew />
        </section>

        {/* 🧑🏽‍🚀 Task - Week 1 */}
        {/* Use the "OurPartners" component here. */}
        <section className="card">
          <h2>Our Partners</h2>
          <OurPartners />
        </section>
      </main>
    </div>
  );
};

export default Crew;
