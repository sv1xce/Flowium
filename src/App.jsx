// import EmailMarketingSection from "./components/EmailMarketingSection.jsx";
// import EngagementSection from "./components/EngagementSection.jsx";
// import ContactSection from "./components/ContactSection.jsx"; 
import MainContent from "./components/MainContent";
function App() {
  return (
    <>
      <header>
        <img
          class="logo"
          src="./images/logo.png"
          alt="Logo of company Flowium"
        />
        <section>
          <h1 class="mouse-memoirs-regular">CRAFT SPELLBINDING</h1>
          <h2 class="montserrat montserrat-bold">campaigns that convert</h2>
          <img src="./images/header-img-content.png" alt="" />
          <p>Hi Friend!</p>

          <p>Ready to cast a spell on your subscribers this Halloween?</p>

          <p>
            Our latest blog post unveils wickedly effective email marketing
            strategies to bewitch your audience and boost sales.
          </p>
          <a class="btn work-sans work-sans-medium" href="#">
            Read Blog Post
          </a>
        </section>
      </header>
      {/* <main>
        <section class="container">
          <h3 class="work-sans work-sans-bold">
            Unlock Email
            <br />
            Marketing Magic
          </h3>
          <p>
            Discover segmentation techniques for targeted campaigns, from
            festive greetings to enticing giveaways.
          </p>
          <p>
            Explore eye-catching email designs that grab attention, and learn
            how to craft compelling subject lines to improve your open rates.
          </p>
        </section>
        <section class="container">
          <h3 class="work-sans work-sans-bold">
            Boost Engagement
            <br />
            This Spooky Season
          </h3>
          <p>
            Don't miss this opportunity to elevate your Halloween marketing.
          </p>
          <p>
            Uncover our collection of email marketing insights and watch your
            engagement grow!
          </p>
          <a class="btn work-sans work-sans-medium" href="#">
            Read Full Blog Post
          </a>
        </section>
        <section class="container">
          <p>
            Need assistance with your Halloween campaign? We’re here to help!
          </p>
          <a class="btn work-sans work-sans-medium" href="#">
            Let’s Get In Touch
          </a>
        </section>
      </main> */}
      {/* <main>
        <EmailMarketingSection />
        <EngagementSection />
        <ContactSection />
      </main> */}
      <MainContent />
      <footer class="container">
        <img
          class="logo"
          src="./images/logo.png"
          alt="Logo of company Flowium"
        />
        <p class="work-sans work-sans-bold">
          GO ABOVE AND BEYOND | PLAY THE LONG GAME
          <br />
          EMBRACE INTEGRITY | PRACTICE INNOVATION
        </p>
        <div class="social-media">
          <p class="work-sans work-sans-bold">Stay connected @flowium </p>
          <ul>
            <li>
              <a href="#"></a>
            </li>
            <li>
              <a href="#"></a>
            </li>
            <li>
              <a href="#"></a>
            </li>
            <li>
              <a href="#"></a>
            </li>
            <li>
              <a href="#"></a>
            </li>
          </ul>
        </div>
        <address>
          <a href="#">
            {" "}
            Flowium 57 Beach St Suite 306 Staten Island, NY 10304{" "}
          </a>
        </address>
      </footer>
    </>
  );
}

export default App;
