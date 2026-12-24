import Head from "next/head";
import { useState } from "react";
import styles from "@/styles/Home.module.css";

const skills = [
  "Windows Server", "Active Directory (AD DS)", "Group Policy (GPO)",
  "DNS", "DHCP", "TCP/IP & Subnetting", "WSUS", "WDS",
  "Linux / RHEL", "VMware vSphere", "Microsoft Azure", "PowerShell",
  "Veeam Backup & Replication v13", "Acronis Cyber Protect", "Commvault",
  "Rubrik", "NetApp Storage", "Power Automate", "ITIL 4", "Azure DevOps"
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

  return (
    <>
      <Head>
        <title>Kishore Ganeshan | Technology Support Engineer & Backup/DR Specialist</title>
        <meta
          name="description"
          content="Kishore Ganeshan is a Technology Support Engineer and Backup & Disaster Recovery Specialist with 3+ years of L2/L3 enterprise infrastructure experience across Windows Server, Active Directory, Group Policy, DNS, DHCP, Linux, VMware, Veeam, Azure and enterprise data protection."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#f7f7f5" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main>
        <header className={styles.header}>
          <a className={styles.brand} href="#home" onClick={closeMenu}>
            GK<span>.</span>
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
              ["Expertise", "#expertise"],
              ["Experience", "#experience"],
              ["Projects", "#projects"],
              ["Certifications", "#certifications"],
              ["Contact", "#contact"]
            ].map(([label, href]) => (
              <a key={label} href={href} onClick={closeMenu}>{label}</a>
            ))}
          </nav>
          <div className={styles.headerDownloads}>
            <a className={styles.headerCta} href="/documents/Kishore_Ganeshan_Technology_Support_Engineer_CV.pdf" download>
              Tech Support CV ↓
            </a>
            <a className={styles.headerSecondaryCta} href="/documents/Kishore_Ganeshan_Resume.pdf" download>
              Backup & DR CV ↓
            </a>
          </div>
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
              <div className={styles.photoCaption}>KISHORE GANESHAN <span>·</span> TECH SUPPORT · BACKUP & DR</div>
            </div>
            <div className={styles.visualTag}>INFRASTRUCTURE · DATA PROTECTION</div>
            <div className={styles.visualIndex}>01 / 06</div>
          </div>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><span /> TECHNOLOGY SUPPORT · BACKUP & DISASTER RECOVERY</p>
            <h1>Supporting systems. <em>Protecting what matters.</em></h1>
            <p className={styles.heroText}>
              I&apos;m Kishore Ganeshan — a Technology Support Engineer and Backup & Disaster Recovery
              Specialist with 3+ years of L2/L3 enterprise infrastructure experience. My work spans
              Windows Server, Active Directory, Group Policy, DNS, DHCP, Linux and VMware, alongside
              Veeam, Azure, enterprise storage, backup operations and disaster recovery.
            </p>
            <div className={styles.actions}>
              <a className={styles.primaryButton} href="/documents/Kishore_Ganeshan_Technology_Support_Engineer_CV.pdf" download>Download Tech Support CV <span>↓</span></a>
              <a className={styles.textButton} href="/documents/Kishore_Ganeshan_Resume.pdf" download>Backup & DR CV <span>↓</span></a>
            </div>
            <div className={styles.heroMeta}>
              <span>COIMBATORE, INDIA</span><span>3+ YEARS EXPERIENCE</span><span>OPEN TO OPPORTUNITIES</span>
            </div>
          </div>
          <a className={styles.scrollCue} href="#about">SCROLL TO EXPLORE ↓</a>
        </section>

        <section className={styles.introStrip}>
          <p>MY PROFESSIONAL FOCUS</p>
          <div>WINDOWS SERVER <b>·</b> ACTIVE DIRECTORY <b>·</b> L2/L3 SUPPORT <b>·</b> BACKUP & RECOVERY <b>·</b> DISASTER RECOVERY</div>
        </section>

        <section className={styles.section} id="about">
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>01 — ABOUT</p>
            <h2>Enterprise support. <em>Resilient infrastructure.</em></h2>
          </div>
          <div className={styles.aboutGrid}>
            <div className={styles.aboutPortrait}>
              <img src="/images/kishore-professional.webp" alt="Kishore Ganeshan professional portrait" />
              <span>PROFILE / 2026</span>
            </div>
            <div className={styles.aboutLead}>
              <p>
                I&apos;m a Technology Support Engineer and Backup & Disaster Recovery Specialist with 3+ years
                of L2/L3 experience supporting a global enterprise customer across 20+ business units.
                My infrastructure work includes Windows Server, Active Directory, user and group
                administration, Group Policy, server roles, DNS, DHCP, WSUS, WDS and Linux.
              </p>
              <p>
                Alongside Windows and infrastructure support, I work across Veeam, Acronis, Commvault,
                Rubrik, NetApp, Azure and VMware. I also contribute to backup and restore validation,
                DR planning and exercises, PowerShell automation, service documentation and team
                mentoring. As an SME trainer, I have trained and assessed 500+ associates in
                Windows Server, Linux, networking and virtualization.
              </p>
              <a className={styles.inlineLink} href="https://www.linkedin.com/in/kishore-ganeshan/" target="_blank" rel="noreferrer">Connect on LinkedIn ↗</a>
            </div>
            <div className={styles.stats}>
              <div><strong>3+</strong><span>Years in infrastructure</span></div>
              <div><strong>20+</strong><span>Business units supported</span></div>
              <div><strong>04</strong><span>Engineers mentored</span></div>
              <div><strong>500+</strong><span>Trainees trained & assessed</span></div>
            </div>
          </div>
        </section>

        <section className={styles.section} id="expertise">
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>02 — CORE EXPERTISE</p>
            <h2>Two disciplines. <em>One infrastructure focus.</em></h2>
            <p className={styles.sectionDescription}>A balanced view of my enterprise technology support and data-protection capabilities.</p>
          </div>
          <div className={styles.expertiseGrid}>
            <article className={styles.expertiseCard}>
              <p className={styles.eyebrow}>01 / TECHNOLOGY SUPPORT</p>
              <h3>Windows Server & Infrastructure Support</h3>
              <p>Administration and L2/L3 troubleshooting across Windows Server and enterprise infrastructure environments.</p>
              <ul>
                <li>Active Directory DS: users, groups, OUs, access and domain joining</li>
                <li>Group Policy Objects: configuration, policy application and troubleshooting</li>
                <li>Windows Server roles, services, Event Viewer and performance checks</li>
                <li>DNS, DHCP, TCP/IP, subnetting and connectivity troubleshooting</li>
                <li>WSUS patch management and WDS deployment support</li>
                <li>Linux/RHEL, VMware vSphere and Azure VM support</li>
              </ul>
            </article>
            <article className={styles.expertiseCard}>
              <p className={styles.eyebrow}>02 / DATA PROTECTION</p>
              <h3>Backup & Disaster Recovery</h3>
              <p>Enterprise backup operations, recovery validation and business-continuity readiness for critical workloads.</p>
              <ul>
                <li>Veeam Backup & Replication v13, Acronis, Commvault and Rubrik</li>
                <li>Backup policies, jobs, repositories, retention and monitoring</li>
                <li>VM-level, file-level and bare-metal restore validation</li>
                <li>Annual DR plans, business-unit recovery documentation and drills</li>
                <li>NetApp storage and Azure backup/infrastructure services</li>
                <li>PowerShell, Power Automate and operational reporting</li>
              </ul>
            </article>
          </div>
        </section>

        <section className={`${styles.section} ${styles.softSection}`} id="experience">
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>03 — EXPERIENCE</p>
            <h2>Supporting infrastructure. <em>Protecting enterprise data.</em></h2>
          </div>
          <article className={styles.experienceCard}>
            <div className={styles.experienceTop}>
              <div className={styles.experienceIdentity}>
                <img src="/images/kishore-professional.webp" alt="Kishore Ganeshan" />
                <div>
                <p className={styles.eyebrow}>JULY 2023 — PRESENT</p>
                <h3>Cloud & Infrastructure Engineer <span>· L2/L3</span></h3>
                <p className={styles.company}>LTM (formerly LTIMindtree) · Coimbatore, India</p>
                </div>
              </div>
              <span className={styles.clientPill}>GLOBAL ENERGY & UTILITIES CLIENT</span>
            </div>
            <div className={styles.experienceColumns}>
              <div>
                <h4>Windows Server & Active Directory</h4>
                <ul>
                  <li>Support Windows Server and Active Directory operations, including user provisioning, password resets, account unlocks, security groups, OU administration, permissions and domain joining.</li>
                  <li>Configure and troubleshoot Group Policy Objects for centralized security settings and user/computer policy enforcement.</li>
                  <li>Troubleshoot Windows services, Event Viewer, server roles, DNS/DHCP, authentication, connectivity and performance issues.</li>
                  <li>Support WSUS patch deployment and validation, WDS operating-system deployment, and periodic server/AD compliance checks.</li>
                </ul>
              </div>
              <div>
                <h4>Backup, DR & infrastructure operations</h4>
                <ul>
                  <li>Administer Veeam Backup & Replication v13, Acronis, Commvault and Rubrik; monitor jobs, policies, repositories and retention.</li>
                  <li>Troubleshoot backup failures, perform RCA and validate VM-level, file-level and bare-metal restores.</li>
                  <li>Prepare annual DR plans, maintain recovery documentation, coordinate DR exercises and validate recovery outcomes.</li>
                  <li>Support VMware, Azure and NetApp infrastructure; automate reporting and operational tasks with PowerShell and Power Automate.</li>
                </ul>
              </div>
            </div>
          </article>
        </section>

        <section className={styles.section} id="skills">
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>04 — TECHNICAL TOOLKIT</p>
            <h2>Technologies across <em>both domains.</em></h2>
          </div>
          <div className={styles.skillGrid}>
            {skills.map((skill, i) => <div className={styles.skill} key={skill}><span>{String(i + 1).padStart(2, "0")}</span>{skill}</div>)}
          </div>
        </section>

        <section className={`${styles.section} ${styles.darkSection}`} id="projects">
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>05 — SELECTED WORK</p>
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

        <section className={styles.section} id="certifications">
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>06 — CERTIFICATIONS & EDUCATION</p>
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

        <section className={styles.contactSection} id="contact">
          <p className={styles.eyebrow}>07 — CONTACT</p>
          <h2>Need reliable support for <em>your infrastructure?</em></h2>
          <p>I&apos;m interested in Technology Support, Windows Server/Active Directory, enterprise infrastructure, backup and disaster recovery opportunities.</p>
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
          <a className={styles.brand} href="#home">GK<span>.</span></a>
          <p>© {new Date().getFullYear()} Kishore Ganeshan. Built with purpose.</p>
          <a href="#home">BACK TO TOP ↑</a>
        </footer>
      </main>
    </>
  );
}
