import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <section className="hero">

        <h1>
          Protecting Consumers.
          Verifying Authenticity.
          Building Trust.
        </h1>

        <p>
          South Africa's Independent Product Verification
          and Consumer Protection Authority.
        </p>

        <div className="buttons">

          <a href="/membership">
            Become Verified
          </a>

          <a href="/report">
            Report a Product
          </a>

          <a href="/verification">
            Request Verification
          </a>

          <a href="/contact">
            Contact Us
          </a>

        </div>

      </section>

      <Footer />
    </>
  );
}