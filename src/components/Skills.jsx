function Skills() {
  const skills = [
    "Python",
    "C",
    "SQL",
    "DSA",
    "Flask",
    "FastAPI",
    "Git",
    "GitHub",
    "JavaScript",
    "React",
    "Cadence Virtuoso",
    "Vivado",
  ];

  return (
    <section
      id="skills"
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
          Skills
        </h2>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "15px",
          }}
        >
          {skills.map((skill) => (
            <div
  key={skill}
  style={{
    background: "#DCE8D5",
    padding: "12px 20px",
    borderRadius: "20px",
    transition: "all 0.3s ease",
    cursor: "pointer",
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "translateY(-5px)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "translateY(0)";
  }}
>
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;