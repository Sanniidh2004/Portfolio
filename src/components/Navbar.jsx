function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 60px",
        background: "#ffffff",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
      }}
    >
     

      <div
        style={{
          display: "flex",
         
          gap: "40px",
        }}
      >
        <a
          href="#about"
          style={{
            color: "#2D3748",
            textDecoration: "none",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => {
            e.target.style.color = "#7A9E7E";
          }}
          onMouseLeave={(e) => {
            e.target.style.color = "#2D3748";
          }}
        >
          About Me
        </a>

        <a
          href="#skills"
          style={{
            color: "#2D3748",
            textDecoration: "none",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => {
            e.target.style.color = "#7A9E7E";
          }}
          onMouseLeave={(e) => {
            e.target.style.color = "#2D3748";
          }}
        >
          Skills
        </a>

        <a
          href="#education"
          style={{
            color: "#2D3748",
            textDecoration: "none",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => {
            e.target.style.color = "#7A9E7E";
          }}
          onMouseLeave={(e) => {
            e.target.style.color = "#2D3748";
          }}
        >
          Education
        </a>

        <a
          href="#projects"
          style={{
            color: "#2D3748",
            textDecoration: "none",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => {
            e.target.style.color = "#7A9E7E";
          }}
          onMouseLeave={(e) => {
            e.target.style.color = "#2D3748";
          }}
        >
          Projects
        </a>

        <a
          href="#experience"
          style={{
            color: "#2D3748",
            textDecoration: "none",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => {
            e.target.style.color = "#7A9E7E";
          }}
          onMouseLeave={(e) => {
            e.target.style.color = "#2D3748";
          }}
        >
          Experience
        </a>
<a
          href="#certification"
          style={{
            color: "#2D3748",
            textDecoration: "none",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => {
            e.target.style.color = "#7A9E7E";
          }}
          onMouseLeave={(e) => {
            e.target.style.color = "#2D3748";
          }}
        >
          Certifications
        </a>
        <a
          href="#positions"
          style={{
            color: "#2D3748",
            textDecoration: "none",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => {
            e.target.style.color = "#7A9E7E";
          }}
          onMouseLeave={(e) => {
            e.target.style.color = "#2D3748";
          }}
        >
          Positions
        </a>
        <a
          href="#research"
          style={{
            color: "#2D3748",
            textDecoration: "none",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => {
            e.target.style.color = "#7A9E7E";
          }}
          onMouseLeave={(e) => {
            e.target.style.color = "#2D3748";
          }}
        >
          Research
        </a>

        <a
          href="#cocurricular"
          style={{
            color: "#2D3748",
            textDecoration: "none",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => {
            e.target.style.color = "#7A9E7E";
          }}
          onMouseLeave={(e) => {
            e.target.style.color = "#2D3748";
          }}
        >
          Co-curricular
        </a>

        <a
          href="#contact"
          style={{
            color: "#2D3748",
            textDecoration: "none",
            transition: "0.3s",
          }}
          onMouseEnter={(e) => {
            e.target.style.color = "#7A9E7E";
          }}
          onMouseLeave={(e) => {
            e.target.style.color = "#2D3748";
          }}
        >
          Contact
        </a>
      </div>
    </nav>
  );
}

export default Navbar;