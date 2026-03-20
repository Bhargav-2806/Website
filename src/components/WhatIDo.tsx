import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };
  useEffect(() => {
    if (ScrollTrigger.isTouch) {
      containerRef.current.forEach((container) => {
        if (container) {
          container.classList.remove("what-noTouch");
          container.addEventListener("click", () => handleClick(container));
        }
      });
    }
    return () => {
      containerRef.current.forEach((container) => {
        if (container) {
          container.removeEventListener("click", () => handleClick(container));
        }
      });
    };
  }, []);
  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 0)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>DEVSECOPS & CI/CD</h3>
              <h4>Secure Pipeline Integration</h4>
              <p>
                Integrated SAST, SCA, and DAST into GitLab CI/Jenkins pipelines for microservices using SonarQube and OWASP ZAP, preventing 76 high-severity vulnerabilities before production. Strengthened secure SDLC through OWASP-based assessments, threat modelling, and remediation collaboration with engineering teams.
              </p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">GitLab CI</div>
                <div className="what-tags">Jenkins</div>
                <div className="what-tags">SonarQube</div>
                <div className="what-tags">OWASP ZAP</div>
                <div className="what-tags">SAST</div>
                <div className="what-tags">SCA</div>
                <div className="what-tags">DAST</div>
                <div className="what-tags">Threat Modelling</div>
                <div className="what-tags">OWASP Top 10</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 1)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>CLOUD SECURITY & COMPLIANCE</h3>
              <h4>Secure Infrastructure-as-Code</h4>
              <p>
                Developed secure Terraform modules and GitOps workflows across AWS/Azure and Kubernetes environments, reducing misconfigurations and eliminating configuration drift. Strengthened container security, secrets management, Zero Trust controls, and disaster recovery readiness while supporting ISO 27001 audit alignment.
              </p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">Terraform</div>
                <div className="what-tags">AWS</div>
                <div className="what-tags">Azure</div>
                <div className="what-tags">Kubernetes</div>
                <div className="what-tags">Docker</div>
                <div className="what-tags">Argo CD</div>
                <div className="what-tags">Trivy</div>
                <div className="what-tags">HashiCorp Vault</div>
                <div className="what-tags">CSPM</div>
                <div className="what-tags">Zero Trust</div>
                <div className="what-tags">AWS Backup</div>
                <div className="what-tags">ISO 27001</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
