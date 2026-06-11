function App() {
  return (
    <>
      <nav style={{
        background:"#0A2342",
        color:"white",
        padding:"20px",
        display:"flex",
        justifyContent:"space-between"
      }}>
        <h2>PIASA</h2>

        <div>
          Home | About | Services | Contact
        </div>
      </nav>

      <section style={{
        background:"#0A2342",
        color:"white",
        height:"90vh",
        display:"flex",
        flexDirection:"column",
        justifyContent:"center",
        alignItems:"center",
        textAlign:"center",
        padding:"20px"
      }}>

        <h1 style={{
          fontSize:"60px",
          maxWidth:"900px"
        }}>
          Protecting Consumers.
          Verifying Authenticity.
          Building Trust.
        </h1>

        <p style={{
          fontSize:"22px",
          maxWidth:"700px"
        }}>
          South Africa's Independent Product Verification and Consumer Protection Authority.
        </p>

        <div style={{
          marginTop:"30px"
        }}>

          <button style={{
            padding:"15px 30px",
            margin:"10px",
            background:"#D4AF37",
            border:"none",
            borderRadius:"8px"
          }}>
            Become Verified
          </button>

          <button style={{
            padding:"15px 30px",
            margin:"10px",
            background:"#D4AF37",
            border:"none",
            borderRadius:"8px"
          }}>
            Report Product
          </button>

        </div>

      </section>

      <section style={{
        padding:"80px 20px",
        textAlign:"center"
      }}>
        <h2>About PIASA</h2>

        <p>
          The Product Integrity Association of South Africa
          protects consumers and businesses from counterfeit,
          unsafe, expired and illegally imported products.
        </p>
      </section>

      <section style={{
        background:"#F5F5F5",
        padding:"80px 20px"
      }}>

        <h2 style={{textAlign:"center"}}>
          Our Services
        </h2>

        <div style={{
          display:"grid",
          gridTemplateColumns:"repeat(auto-fit,minmax(250px,1fr))",
          gap:"20px",
          marginTop:"40px"
        }}>

          <div>
            <h3>Retailer Verification</h3>
            <p>Verify retailers and improve consumer trust.</p>
          </div>

          <div>
            <h3>Supplier Verification</h3>
            <p>Authenticate supplier credibility.</p>
          </div>

          <div>
            <h3>Compliance Audits</h3>
            <p>Ensure regulatory compliance.</p>
          </div>

          <div>
            <h3>Brand Protection</h3>
            <p>Protect businesses against counterfeit products.</p>
          </div>

        </div>

      </section>

      <footer style={{
        background:"#111",
        color:"white",
        padding:"50px",
        textAlign:"center"
      }}>

        <h3>PIASA (Pty) Ltd</h3>

        <p>Founder: Joachim Moobi</p>

        <p>Midrand, Gauteng, South Africa</p>

        <p>PIASA.safe@gmail.com</p>

        <p>063 932 7925</p>

      </footer>
    </>
  )
}

export default App