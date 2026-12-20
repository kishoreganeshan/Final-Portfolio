import Head from "next/head";
import { useEffect, useState } from "react";
import styles from "@/styles/Home.module.css";

const skills = [
  "Veeam Backup & Replication v13", "Microsoft Azure", "VMware vSphere",
  "Windows Server", "Linux", "Active Directory", "PowerShell", "NetApp",
  "Acronis Cyber Protect", "ITIL 4", "Power Automate", "Azure DevOps"
];

const projects = [
  {
    number: "01",
    category: "BACKUP & DATA PROTECTION",
    title: "Enterprise Backup Operations",
    description:
      "Enterprise backup administration and operational support using Veeam Backup & Replication v13, including job monitoring, backup copy jobs, repository checks, troubleshooting and recovery validation.",
    tags: ["Veeam v13", "Backup Monitoring", "Restore Operations"]
  },
  {
    number: "02",
    category: "BUSINESS CONTINUITY",
    title: "Disaster Recovery Readiness",
    description:
      "Preparation of annual DR plans and business-unit recovery documentation, coordination of recovery exercises, failover and restore testing, outcome documentation and follow-up tracking.",
    tags: ["DR Planning", "RTO / RPO", "Recovery Testing"]
  },
  {
    number: "03",
    category: "CLOUD INFRASTRUCTURE",
    title: "Azure Infrastructure & Storage",
    description:
      "Infrastructure support across Azure virtual machines, networking and storage services, including Azure Blob Storage used in backup repository workflows.",
    tags: ["Azure VMs", "Azure Blob", "Networking"]
  },
  {
    number: "04",
    category: "AUTOMATION",
    title: "PowerShell Operations Reporting",
    description:
      "PowerShell-based collection of Veeam configuration, job, backup-copy and service information, plus operational reporting and routine service automation.",
    tags: ["PowerShell", "Reporting", "Automation"]
  }
];

const certifications = [
  ["Microsoft Certified: Azure Fundamentals", "AZ-900"],
  ["Microsoft Certified: Azure AI Apps and Agents Developer Associate", "AI-103"],
  ["ITIL 4 Foundation", "IT Service Management"],
  ["Rubrik Certified System Administrator", "Rubrik"],
  ["LTIMindtree Certified Agile Practitioner", "Agile"],
  ["IBM Automation Badge", "Automation"],
  ["Mastering PowerShell 5", "Technical Training"]
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const targets = document.querySelectorAll(".reveal-on-scroll");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Head>
        <title>Kishore Ganeshan | Backup & Disaster Recovery Specialist</title>
        <meta
          name="description"
          content="Professional portfolio of Kishore Ganeshan — Backup and Disaster Recovery Specialist focused on enterprise data protection, recovery readiness, Veeam, Azure and infrastructure operations."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#f7f7f5" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main>
        <header className={styles.header}>
          <a className={styles.brand} href="#home" onClick={closeMenu} aria-label="GKBytes home">
            <img src="/images/gkbytes-logo.png" alt="GKBytes logo" />
          </a>
          <button
            className={styles.menuButton}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
          <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}>
            {[
              ["Home", "#home"],
              ["About", "#about"],
              ["Experience", "#experience"],
              ["Projects", "#projects"],
              ["Certifications", "#certifications"],
              ["Contact", "#contact"]
            ].map(([label, href]) => (
              <a key={label} href={href} onClick={closeMenu}>{label}</a>
            ))}
          </nav>
          <a className={styles.headerCta} href="/documents/Kishore_Ganeshan_Resume.pdf" download="Kishore_Ganeshan_Resume.pdf">
            Download CV ↗
          </a>
        </header>

        <section className={styles.hero} id="home">
          <div className={styles.heroVisual}>
            <div className={`${styles.orbit} ${styles.orbitOne}`} />
            <div className={`${styles.orbit} ${styles.orbitTwo}`} />
            <div className={styles.profilePhotoFrame}>
              <img
                className={styles.profilePhoto}
                src="/images/kishore-cutout.png"
                alt="Kishore Ganeshan in professional business attire"
              />
              <div className={styles.photoCaption}>KISHORE GANESHAN <span>·</span> BACKUP & DISASTER RECOVERY</div>
            </div>
            <div className={styles.visualTag}>BE PREPARED.</div>
            <div className={styles.visualIndex}>01 / 06</div>
          </div>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><span /> BACKUP & DISASTER RECOVERY SPECIALIST</p>
            <h1>Protecting data. <em className={styles.taglineTyping}>Preparing for the unexpected.</em></h1>
            <p className={styles.heroText}>
              I&apos;m Kishore Ganeshan — a Backup and Disaster Recovery Specialist focused on
              enterprise data protection, recovery planning and business continuity. I work
              across Veeam, Azure, VMware and enterprise storage to help keep critical workloads
              protected and recoverable when disruption strikes.
            </p>
            <div className={styles.actions}>
              <a className={styles.primaryButton} href="/documents/Kishore_Ganeshan_Resume.pdf" download="Kishore_Ganeshan_Resume.pdf">Download Resume <span>↓</span></a>
              <a className={styles.textButton} href="#contact">Let&apos;s connect <span>→</span></a>
            </div>
            <div className={styles.heroMeta}>
              <span>COIMBATORE, INDIA</span><span>3.5+ YEARS EXPERIENCE</span><span>OPEN TO OPPORTUNITIES</span>
            </div>
          </div>
          <a className={styles.scrollCue} href="#about">SCROLL TO EXPLORE ↓</a>
        </section>

        <section className={styles.introStrip}>
          <p>MY PROFESSIONAL FOCUS</p>
          <div>DATA PROTECTION <b>·</b> BACKUP & RECOVERY <b>·</b> DISASTER RECOVERY <b>·</b> BUSINESS CONTINUITY <b>·</b> AUTOMATION</div>
        </section>

        <section className={`${styles.section} reveal-on-scroll`} id="about">
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>01 — ABOUT</p>
            <h2>Protecting what matters. <em>Planning for what comes next.</em></h2>
          </div>
          <div className={styles.aboutGrid}>
            <div className={styles.aboutPortrait}>
              <img src="/images/kishore-professional.webp" alt="Kishore Ganeshan professional portrait" />
              <span>PROFILE / 2026</span>
            </div>
            <div className={styles.aboutLead}>
              <p>
                I&apos;m a Backup and Disaster Recovery Specialist with 3.5+ years of L2/L3 experience
                supporting enterprise data protection, recovery operations and infrastructure
                services for a global energy and utilities client.
              </p>
              <p>
                My work spans Veeam backup operations, restore validation, annual Disaster Recovery
                exercises, recovery documentation and PowerShell automation. I collaborate
                with technical teams to strengthen recovery readiness and support business
                continuity through dependable, well-documented processes.
              </p>
              <a className={styles.inlineLink} href="https://www.linkedin.com/in/kishore-ganeshan/" target="_blank" rel="noreferrer">Connect on LinkedIn ↗</a>
            </div>
            <div className={styles.stats}>
              <div><strong>3.5+</strong><span>Years in infrastructure</span></div>
              <div><strong>20+</strong><span>Business units supported</span></div>
              <div><strong>04</strong><span>Engineers mentored</span></div>
              <div><strong>500+</strong><span>Trainees trained & assessed</span></div>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.softSection} reveal-on-scroll`} id="experience">
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>02 — EXPERIENCE</p>
            <h2>Backup operations and <em>recovery readiness.</em></h2>
          </div>
          <article className={styles.experienceCard}>
            <div className={styles.experienceTop}>
              <div className={styles.experienceIdentity}>
                <img src="/images/kishore-professional.webp" alt="Kishore Ganeshan" />
                <div>
                <p className={styles.eyebrow}>JULY 2023 — PRESENT</p>
                <h3>Backup & Disaster Recovery Specialist <span>· L2/L3</span></h3>
                <p className={styles.company}>LTM (formerly LTIMindtree) · Coimbatore, India</p>
                </div>
              </div>
              <span className={styles.clientPill}>GLOBAL ENERGY & UTILITIES CLIENT</span>
            </div>
            <div className={styles.experienceColumns}>
              <div>
                <h4>Backup & recovery</h4>
                <ul>
                  <li>Administer and support Veeam Backup & Replication v13, backup jobs, backup copy jobs and repositories.</li>
                  <li>Monitor backup operations, troubleshoot failed jobs, perform RCA and drive incidents through resolution.</li>
                  <li>Support VM-level, file-level, bare-metal and full-system recovery, validating restore outcomes.</li>
                </ul>
              </div>
              <div>
                <h4>Disaster recovery & service</h4>
                <ul>
                  <li>Prepare annual DR plans and business-unit recovery documentation; coordinate and execute DR drills.</li>
                  <li>Participate in failover and restore testing, record outcomes and coordinate follow-up actions.</li>
                  <li>Work with global stakeholders and technical teams, following ITIL-aligned incident and change processes.</li>
                </ul>
              </div>
            </div>
          </article>
        </section>

        <section className={`${styles.section} reveal-on-scroll`} id="skills">
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>03 — TOOLKIT</p>
            <h2>Technologies behind <em>dependable recovery.</em></h2>
          </div>
          <div className={styles.skillGrid}>
            {skills.map((skill, i) => <div className={styles.skill} key={skill}><span>{String(i + 1).padStart(2, "0")}</span>{skill}</div>)}
          </div>
        </section>

        <section className={`${styles.section} ${styles.darkSection} reveal-on-scroll`} id="projects">
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>04 — SELECTED WORK</p>
            <h2>Practical work. <em>Measurable reliability.</em></h2>
            <p className={styles.sectionDescription}>A selection of technical workstreams and capabilities from enterprise infrastructure operations.</p>
          </div>
          <div className={styles.projectGrid}>
            {projects.map((project) => (
              <article className={styles.projectCard} key={project.number}>
                <div className={styles.projectNumber}>{project.number}</div>
                <p className={styles.eyebrow}>{project.category}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className={styles.tags}>{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              </article>
            ))}
          </div>
          <p className={styles.disclaimer}>Project descriptions are presented at a general level and omit confidential client configurations and information.</p>
        </section>

        <section className={`${styles.section} reveal-on-scroll`} id="certifications">
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>05 — CERTIFICATIONS & EDUCATION</p>
            <h2>Building expertise. <em>Earning distinction.</em></h2>
          </div>
          <div className={styles.credentialsGrid}>
            <div className={styles.credentialList}>
              {certifications.map(([title, detail], i) => (
                <div className={styles.credential} key={title}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <div><h3>{title}</h3><p>{detail}</p></div>
                  <b>↗</b>
                </div>
              ))}
            </div>
            <aside className={styles.educationCard}>
              <p className={styles.eyebrow}>EDUCATION</p>
              <h3>B.Sc. Computer Science</h3>
              <p>Kongu Arts and Science College<br/>Bharathiar University · May 2023</p>
              <div className={styles.goldMedal}>GOLD<br/>MEDALIST</div>
              <strong className={styles.cgpa}>CGPA · 8.7 / 10</strong>
              <hr />
              <p className={styles.eyebrow}>RECOGNITION</p>
              <ul>
                <li>LTIMindtree Best Techie Award — 2023</li>
                <li>Overall Best Outgoing UG — 2023</li>
                <li>Smart India Hackathon National Finalist — 2022</li>
              </ul>
            </aside>
          </div>
          <p className={styles.disclaimer}>Credential names are shown as currently recorded. Add official verification links where available before publishing.</p>
        </section>

        <section className={`${styles.contactSection} reveal-on-scroll`} id="contact">
          <p className={styles.eyebrow}>06 — CONTACT</p>
          <h2>Have a challenge worth <em>solving?</em></h2>
          <p>I&apos;m interested in opportunities focused on enterprise backup, disaster recovery, data protection and business continuity.</p>
          <div className={styles.contactActions}>
            <a className={styles.primaryButton} href="mailto:hello@kishoreganeshan.in">Email me ↗</a>
            <a className={styles.outlineButton} href="https://www.linkedin.com/in/kishore-ganeshan/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
          <div className={styles.contactDetails}>
            <a href="mailto:hello@kishoreganeshan.in">hello@kishoreganeshan.in</a>
            <span>Coimbatore, Tamil Nadu, India</span>
          </div>
        </section>

        <footer className={styles.footer}>
          <a className={styles.brand} href="#home" aria-label="GKBytes home"><img src="/images/gkbytes-logo.png" alt="GKBytes logo" /></a>
          <p>© {new Date().getFullYear()} Kishore Ganeshan. Built with purpose.</p>
          <a href="#home">BACK TO TOP ↑</a>
        </footer>
      </main>
    </>
  );
}
