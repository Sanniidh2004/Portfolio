function Education() {
  return (
    <section
      id="education"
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
            color: "#2D3748",
          }}
        >
          Education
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
              KIIT University, Bhubaneswar
            </h3>

            <span
              style={{
                
                color: "#555",
              }}
            >
              2023 - 2027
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
              B.Tech in Electronics and Computer Science Engineering
            </p>

            <span
              style={{
                
                color: "#2D3748",
              }}
            >
              CGPA: 9.10
            </span>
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
              Maharishi Vidya Mandir, Silchar
            </h3>

            <span
              style={{
                
                color: "#555",
              }}
            >
              2021 - 2023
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
              AISSCE (Class XII)
            </p>

            <span
              style={{
                
                color: "#2D3748",
              }}
            >
              Percentage: 86.50%
            </span>
          </div>
        </div>

       

        <div
          style={{
            background: "#fff",
            padding: "30px",
            borderRadius: "18px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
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
              Maharishi Vidya Mandir, Silchar
            </h3>

            <span
              style={{
                
                color: "#555",
              }}
            >
              2021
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
              AISSE (Class X)
            </p>

            <span
              style={{
                
                color: "#2D3748",
              }}
            >
              Percentage: 95.20%
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;