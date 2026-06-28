function Positions() {
  return (
    <section
      id="positions"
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
          Positions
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
              IEEE PELS KIIT SBC
            </h3>

            <span
              style={{
                
                color: "#555",
              }}
            >
              Secretary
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
              Served as the Secretary of the KIIT Student Branch Chapter of IEEE Power Electronics Society, and conducted workshops and technucal talks by dignitaries.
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
              IEEE EDS KIIT SBC
            </h3>

            <span
              style={{
                
                color: "#555",
              }}
            >
              Secretary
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
              Led the IEEE Electron Devices Society under the KIIT Student Branch Chapter as the Secretary and conducted workshops as well as seminars and technical talks. I have also worked in the R&D department of the society and successfuly published a paper presented at AESPC 2025.
            </p>

          
          </div>
        </div>
</div>

    </section>
  );
}

export default Positions;