function Research() {
  return (
    <section
      id="research"
      style={{
        padding: "80px 40px",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "auto",
        }}
      >
        <h2
          style={{
            fontSize: "2.5rem",
            marginBottom: "30px",
          }}
        >
          Research
        </h2>

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "16px",
            boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
            transition: "all 0.3s ease",
    cursor: "pointer"
            
          }}
          onMouseEnter={(e) => {
    e.currentTarget.style.transform = "translateY(-8px)";
    e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.15)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.08)";
  }}
     
        >
          <h3>
            Optimizing Double Channel FinFETs: The Role of Source/Drain Asymmetry
          </h3>

          <p style={{ marginTop: "12px" }}>
            Second author of the research paper Optimizing Double Channel FinFETs: The Role of Source/Drain
Asymmetry, and also presented the paper at AESP Conference 2025.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Research;