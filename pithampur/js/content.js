/**
 * Resume Content Configuration
 * ==============================================================================
 * Comprehensive 1-Page ATS-Optimized Resume for Pithampur Industrial Belt.
 * 
 * Tracks:
 * 1. 'mis'         -> MIS Executive & Computer Operations (Excel, Data, ERP, Reporting)
 * 2. 'it_support'  -> IT Support & System Administration (Hardware, OS, LAN, Backups)
 * 3. 'general_it'  -> Computer / IT Operations Executive (Balanced Backup Option)
 * ==============================================================================
 */

window.RESUME_DATA = {
  // Candidate Header & Contact Information
  header: {
    name: "JITENDRA KUSHWAH",
    location: "Indore / Pithampur Industrial Belt, MP, India",
    phone: "+91 9009355417",
    email: "jitendrakushwahsingh@gmail.com",
    linkedin: "https://linkedin.com/in/singhjitendrakushwah",
    github: "https://github.com/singhjitendrakushwah",
    portfolio: "https://singhjitendrakushwah.github.io"
  },

  tracks: {
    // --------------------------------------------------------------------------
    // TRACK 1: MIS Executive & Computer Operations (Primary for Plant MIS)
    // --------------------------------------------------------------------------
    mis: {
      id: "mis",
      label: "MIS & Operations",
      targetTitle: "MIS Executive / Computer Operations Specialist",
      subtitle: "Advanced Excel • MIS Reporting • Data Management • ERP Data Entry • Computer Operations",
      summary: "Detail-oriented and technically proficient Computer Professional with dual qualifications of ITI COPA (NCVT) and B.E. in Computer Science, backed by ~5 years of professional IT and data operations experience. Proven expertise in advanced MS Excel (VLOOKUP, XLOOKUP, Pivot Tables, Formulas, Data Validation), MIS report preparation, database queries (SQL), and electronic data processing. Highly skilled in maintaining plant data, inventory logs, and production records for industrial and manufacturing enterprises in Pithampur such as Force Motors and Shilpa Pharma.",
      
      skillCategories: [
        {
          category: "MIS & Office Operations",
          skills: "Advanced MS Excel (Pivot Tables, VLOOKUP, XLOOKUP, Conditional Formatting, Macros, SUMIFS), MIS Reporting (Daily/Weekly/Monthly), MS Word & PowerPoint, Hindi & English Typing, Data Entry & Validation"
        },
        {
          category: "Databases & SQL Queries",
          skills: "SQL Data Queries, PostgreSQL, MySQL, MongoDB, Data Extraction & Filtering, Excel/CSV Batch Imports & Exports, Error Auditing & Data Reconciliation"
        },
        {
          category: "Computer & System Skills",
          skills: "Windows 10/11 & Linux Operations, ERP / SAP Data Entry Workflow, File Management & Cloud Storage, Internet & Email Communications, Scheduled Data Backup & Recovery"
        },
        {
          category: "IT Support & Automation",
          skills: "Desktop & Peripheral Setup (Printers, Scanners, Barcode Readers), LAN/Internet Troubleshooting, Automated Report Generation, Basic Scripting (Python/JS), SOP Compliance"
        }
      ],

      experienceHighlights: [
        "Database Administration & Queries: Managed structured relational (PostgreSQL, MySQL) and document (MongoDB) databases; authored SQL queries to extract, clean, and validate business records with 100% data integrity.",
        "Automated MIS & Excel Reports: Engineered background report pipelines delivering dynamic PDF summaries and batch Excel exports, reducing manual report compilation latency from 8s to under 150ms.",
        "System Reliability & Access Control: Configured Role-Based Access Control (RBAC) security guards across multi-tier applications to ensure strict data confidentiality and user permission integrity.",
        "Technical Troubleshooting & Support: Identified and resolved software, database, and system-level bugs; maintained server uptime and assisted operational teams in resolving daily workflow bottlenecks.",
        "Data Backup & Process Documentation: Established standard operating procedures (SOPs), scheduled data backup routines, and maintained accurate technical documentation."
      ]
    },

    // --------------------------------------------------------------------------
    // TRACK 2: IT Support & System Administration
    // --------------------------------------------------------------------------
    it_support: {
      id: "it_support",
      label: "IT Support & Systems",
      targetTitle: "IT Support Executive / System Support Engineer",
      subtitle: "Desktop Support • System Administration • LAN & Networking • Hardware/Software Maintenance",
      summary: "Proactive and certified IT Support Professional holding ITI COPA (NCVT) and B.E. in Computer Science, with ~5 years of hands-on professional IT experience. Proficient in OS installation and troubleshooting (Windows 10/11, Linux), peripheral and network setup, desktop support, data backup procedures, and IT asset maintenance. Dedicated to maintaining high system uptime, securing digital records, and providing prompt technical assistance in manufacturing and corporate environments.",
      
      skillCategories: [
        {
          category: "Hardware & Desktop Support",
          skills: "Desktop & Laptop Hardware Troubleshooting, OS Installation (Windows 10/11, Linux), Peripheral Setup (Printers, Scanners, Barcode Readers, Biometrics), Antivirus & Patch Updates"
        },
        {
          category: "Networking & Infrastructure",
          skills: "LAN / Ethernet Configuration, IP Addressing (TCP/IP, DHCP, DNS), Wi-Fi Setup, Router & Switch Basics, Remote Desktop Support (AnyDesk, TeamViewer, RDP)"
        },
        {
          category: "Data & Systems Management",
          skills: "System & Database Backups, User Account & Role Management, MS Office 365 / Outlook Configuration, Basic SQL Database Maintenance, Preventive IT Maintenance"
        },
        {
          category: "Office Tools & Documentation",
          skills: "MS Excel (VLOOKUP, Pivot, Formulas), MS Word Documentation, IT Asset Inventory Tracking, Helpdesk Ticket Resolution, Hindi & English Communication"
        }
      ],

      experienceHighlights: [
        "System & Application Maintenance: Managed system stability and uptime for enterprise application platforms, handling OS updates, server monitoring, and software configurations.",
        "Technical Troubleshooting: Diagnosed and resolved complex system anomalies, database connection dropouts, and hardware/software issues, minimizing operational downtime.",
        "User Access & Data Security: Implemented role-based authorization guards (RBAC) to ensure only authorized personnel accessed sensitive data; maintained scheduled system backups.",
        "Automated Task Scheduling: Configured automated cron schedulers and background queues for daily system health checks, log rotation, and data maintenance.",
        "Documentation & User Training: Drafted technical guides and trained internal team members on system navigation, software tools, and data security protocols."
      ]
    },

    // --------------------------------------------------------------------------
    // TRACK 3: General IT & Computer Specialist (Backup Option)
    // --------------------------------------------------------------------------
    general_it: {
      id: "general_it",
      label: "Computer / IT Executive",
      targetTitle: "Computer / IT Operations Executive",
      subtitle: "Computer Operations • MIS Reporting • IT Systems Support • Database Management",
      summary: "Versatile and highly capable Computer & IT Professional with ITI COPA (NCVT) and B.E. in Computer Science with ~5 years of professional IT industry experience. Combines the grounded, practical discipline of a certified computer operator with strong engineering problem-solving and database capabilities. Capable of handling high-volume computer operations, MIS reporting, system troubleshooting, and plant software management for industrial leaders in Pithampur.",
      
      skillCategories: [
        {
          category: "Computer & MIS Operations",
          skills: "Advanced MS Excel (Pivot Tables, VLOOKUP, XLOOKUP, Data Cleaning), MIS & Dashboard Reporting, MS Office Suite (Word, PowerPoint, Outlook), English & Hindi Typing, ERP Data Workflow"
        },
        {
          category: "Databases & Data Management",
          skills: "SQL Queries (PostgreSQL, MySQL), MongoDB, Data Verification & Reconciliation, Automated Excel/PDF Report Pipelines, Scheduled Data Backup Procedures"
        },
        {
          category: "IT Systems & Troubleshooting",
          skills: "Windows 10/11 & Linux System Maintenance, LAN/Internet Troubleshooting, Hardware & Peripheral Setup (Printers, Scanners, Barcodes), Remote Desktop & User Support"
        },
        {
          category: "Programming & Automation",
          skills: "Scripting (Python, JavaScript), Task Automation, Web Portal Navigation, Technical Documentation, Standard Operating Procedures (SOPs)"
        }
      ],

      experienceHighlights: [
        "Database & Data Management: Maintained database records across PostgreSQL and MongoDB; authored SQL queries for data verification, error auditing, and routine operational reporting.",
        "Automated MIS Report Generation: Developed asynchronous processing pipelines delivering dynamic PDF summaries and batch Excel exports, reducing manual report compilation time by over 90%.",
        "System Stability & User Support: Maintained 99%+ system uptime, configured user role-based permissions (RBAC), and provided prompt technical troubleshooting to operational staff.",
        "Data Backups & Security: Configured routine data backup schedules, enforced IT security protocols, and ensured zero data loss across business operations.",
        "Process Automation: Identified manual repetitive data workflows and created automated scripts to streamline day-to-day computer and administrative tasks."
      ]
    }
  },

  // Educational Qualifications
  education: [
    {
      degree: "Bachelor of Engineering (B.E.) in Computer Science",
      institution: "Sri Aurobindo Institute of Technology, Indore (RGPV)",
      duration: "2015 – 2019",
      location: "Indore, MP",
      details: "Coursework: Database Management Systems (DBMS), Operating Systems, Computer Networks, and Problem-Solving."
    },
    {
      degree: "ITI COPA (Computer Operator and Programming Assistant)",
      institution: "National Council for Vocational Training (NCVT)",
      duration: "Certified (NCVT Govt. of India)",
      location: "Madhya Pradesh",
      details: "Practical training: Computer Operations, MS Office / Advanced Excel, Database Concepts, Office Automation, and Accounting Software."
    },
    {
      degree: "Higher Secondary Certificate (12th - PCM)",
      institution: "M.P. Board of Secondary Education",
      duration: "Completed",
      location: "Madhya Pradesh",
      details: "Physics, Chemistry, and Mathematics (PCM) stream."
    },
    {
      degree: "Secondary School Certificate (10th)",
      institution: "M.P. Board of Secondary Education",
      duration: "Completed",
      location: "Madhya Pradesh",
      details: "General curriculum with distinction in Science and Mathematics."
    }
  ],

  // Professional Experience
  experience: [
    {
      company: "WebiWork Technologies Pvt. Ltd.",
      location: "Indore, MP, India",
      role: "Software & Systems Professional (Progressive Growth: Junior to Senior Developer)",
      period: "January 2022 – Present (~5 Years Total)"
    }
  ],

  // Key Practical Projects
  projects: [
    {
      title: "Automated Assessment & MIS Report Generator",
      tools: "Node.js, MongoDB, Redis, Excel Export, PDF Generation",
      description: "Engineered an automated data evaluation engine that processes complex assessment submissions and compiles structured multi-page PDF performance reports and Excel data sheets asynchronously."
    },
    {
      title: "Enterprise Inventory & Rental Operations Platform",
      tools: "MySQL, TypeORM, REST APIs, Automated Cron Schedulers",
      description: "Designed database architecture and background scheduler services for equipment tracking, logging inventory transactions, and triggering automated expiry notifications."
    }
  ],

  // Plant IT & Operational Capabilities
  plantCapabilities: [
    { title: "Plant ERP & Data Entry", desc: "Familiar with ERP workflows for material in/outward logging, inventory updates, dispatch invoicing, and production data recording." },
    { title: "Hardware & Peripheral Setup", desc: "Experience connecting and troubleshooting desktop PCs, thermal barcode printers, scanners, weighing scale interfaces, and biometric attendance units." },
    { title: "Data Integrity & Audits", desc: "Disciplined approach to data verification, error reconciliation, scheduled data backups, and maintaining audit-ready documentation." },
    { title: "Shift Flexibility", desc: "Ready to work across factory and office shifts with high punctuality, dedication, and cross-departmental coordination." }
  ],

  // Personal Details
  personalDetails: {
    fatherName: "Mr. [To be updated]",
    dob: "[DD/MM/YYYY]",
    gender: "Male",
    maritalStatus: "[Single / Married]",
    nationality: "Indian",
    languages: "Hindi (Fluent / Native), English (Professional Working)",
    address: "Indore / Pithampur Industrial Region, MP, India"
  },

  // Key Strengths
  strengths: [
    "Quick learner capable of mastering plant-specific ERP/software within days.",
    "Dual competence: Practical vocational discipline (ITI COPA) with analytical engineering problem-solving (B.E. CS).",
    "High accuracy in data entry, verification, and automated reporting.",
    "Strong reliability, punctual work ethic, and ability to coordinate across factory and office shifts.",
    "Hands-on mindset for hardware, OS, networking, and software troubleshooting."
  ],

  defaultTrack: "mis"
};
