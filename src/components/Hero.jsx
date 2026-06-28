import hero from "../assets/hero.png.jpeg";
function Hero() {
  return (
    <section
  style={{
    minHeight: "85vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px",
  }}
>
  <div
    style={{
      maxWidth: "1200px",
      width: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "50px",
    }}
  >
    {/* Left Side */}
    <div>
      <h2>
      <p
        style={{
          color: "#7A9E7E",
          fontWeight: "bold",
        }}
      >
        Hello! I am
      </p>
    </h2>
      <h1
        style={{
          fontSize: "3rem",
          marginTop: "10px",
        }}
      >
        Sannidhi Deb
      </h1>

      <h3
        style={{
          color: "#666",
          marginTop: "15px",
        }}
      >
        Electronics & Computer Science Engineer
      </h3>

      <p 
        style={{
          
          maxWidth: "550px",
          marginTop: "25px",
          lineHeight: "1.8",
        }}
      >
        Building intelligent systems through Artificial Intelligence,
        Machine Learning, Research and Engineering.
      </p>

      <a
  href="/Resume.pdf"
  download
>
  <button
  style={{
    marginTop: "32px",
    padding: "12px 24px",
    border: "none",
    borderRadius: "10px",
    background: "#7A9E7E",
    color: "white",
    cursor: "pointer",
    transition: "all 0.3s ease",
  }}
  onMouseEnter={(e) => {
    e.target.style.transform = "scale(1.05)";
  }}
  onMouseLeave={(e) => {
    e.target.style.transform = "scale(1)";
  }}
>
  Download Resume
</button>
</a>
    </div>

<div
  style={{
    marginTop: "20px",
    display: "flex",
    gap: "20px",
  }}
>
  <a href="https://github.com/Sanniidh2004">
    GitHub
  </a>

  <a href="https://www.linkedin.com/in/sannidhi-deb-a5a264311/">
    LinkedIn
  </a>

  <a href="mailto:debsannidhi@gmail.com">
    Email
  </a>
</div>

    {/* Right Side */}
    <div>
      <img
  src={hero}
  alt="Sannidhi Deb"
  style={{
    width: "350px",
    height: "350px",
    objectFit: "cover",
    borderRadius: "50%",
    transition: "all 0.4s ease",
    cursor: "pointer",
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "scale(1.05)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "scale(1)";
  }}
/>
    </div>
  </div>
</section>
  );
}

export default Hero;