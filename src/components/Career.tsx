import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Security and Governance Consultant</h4>
                <h5>Freelancer, Germany</h5>
              </div>
              <h3>Oct 2025 - Dec 2025</h3>
            </div>
            <p>
              Helping startups and SMEs adopt AI responsibly through compliance, risk management, and security-by-design practices. Skilled in aligning AI systems with frameworks such as the EU AI Act and NIST AI RMF, while conducting risk and impact assessments across the AI lifecycle. Focused on building practical governance frameworks and securing LLM-driven pipelines against emerging threats like prompt injection, data leakage, and adversarial misuse.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>DevSecOps Engineer</h4>
                <h5>Tesco, London</h5>
              </div>
              <h3>2022 - 2025</h3>
            </div>
            <p>
              Experience securing CI/CD pipelines, Kubernetes, and cloud infrastructure for large-scale e-commerce platforms. Skilled in integrating security scanning, Infrastructure as Code, GitOps, and secrets management into modern delivery workflows, with a strong focus on reducing risk through automation, secure design, vulnerability management, and resilience engineering across AWS, Azure, Terraform, Docker, and Kubernetes.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>MSc Cybersecurity Management</h4>
                <h5>University of Law, Liverpool Street</h5>
              </div>
              <h3>2024 - 2025</h3>
            </div>
            <p>
              Completed master's degree with commendation in Cyber security management.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Aviation Cybersecurity Project</h4>
                <h5>Brunel University London</h5>
              </div>
              <h3>2021</h3>
            </div>
            <p>
              Cybersecurity experience in aviation systems, focused on UAV monitoring and GPS Spoofing alert. Skilled in vulnerability scanning, securing drone data networks, and supporting aviation compliance training.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
