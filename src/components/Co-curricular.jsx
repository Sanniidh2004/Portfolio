function Cocurricular() {
  return (
    <section
      id="cocurricular"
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
          Co-curricular
        </h2>

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "16px",
            marginBottom: "25px",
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
            Student of the Year 2019
          </h3>

         
        </div>

<div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "16px",
            marginBottom: "25px",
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
            Tech Kid of the Year 2019, NIT Silchar
          </h3>

         
        </div>

<div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "16px",
            marginBottom: "25px",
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
            Runner-up : Inter-District Badminton Championship 2013
          </h3>

         
        </div>

      </div>
    </section>
  );
}

export default Cocurricular;