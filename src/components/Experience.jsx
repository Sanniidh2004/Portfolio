function Experience() {
  return (
    <section
      id="experience"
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
            marginBottom: "40px",
          }}
        >
          Experience
        </h2>

        


<div
          style={{
            background: "#fff",
            padding: "30px",
            borderRadius: "18px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
            marginBottom: "25px",
            transition: "all 0.3s ease",
            cursor: "pointer",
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
          {/* Row 1 */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "15px",
            }}
          >
            <h3
              style={{
                margin: 0,
                color: "#2D3748",
               
              }}
            >
              Summer Trainee — Northeast Frontier Railway
            </h3>

            <span
              style={{
                
                color: "#555",
              }}
            >
              May 2025 - June 2025
            </span>
          </div>

          {/* Row 2 */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <p
              style={{
                margin: 0,
                
                color: "#555",
              }}
            >
              Worked on railway signalling systems including Relay Interlocking,
            Electronic Interlocking, Track Circuits, IPS systems and BPAC.
            </p>

            
          </div>
        </div>

        

        <div
          style={{
            background: "#fff",
            padding: "30px",
            borderRadius: "18px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
            marginBottom: "25px",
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
          {/* Row 1 */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "15px",
            }}
          >
            <h3
              style={{
                margin: 0,
                color: "#2D3748",
                
              }}
            >
              Summer Trainee — CISCO Networking Academy (AICTE program)
            </h3>

            <span
              style={{
                
                color: "#555",
              }}
            >
              April 2026 - June 2026
            </span>
          </div>

          {/* Row 2 */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <p
              style={{
                margin: 0,
                
                color: "#555",
              }}
            >
              Developed practical projects in areas like Python programming, Data Science and emerging AI technologies as
well as Network configuration, while meeting internship milestones and deadlines.
            </p>

          
          </div>
        </div>
</div>

    </section>
  );
}

export default Experience;