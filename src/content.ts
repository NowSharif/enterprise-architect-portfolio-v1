// Edit this file each quarter. Keep client-confidential details out of public case studies.
export const profile = {
  name: "Your Name",
  initials: "YN",
  role: "Enterprise Technology Architect",
  location: "India · Available for remote engagements",
  email: "hello@yourdomain.com",
  linkedin: "https://www.linkedin.com/in/your-profile/",
  headline: "Architecting enterprise platforms. Engineering intelligent solutions.",
  intro: "I help organizations design, extend and integrate enterprise platforms — combining architecture-level thinking with hands-on engineering across ServiceNow and Salesforce.",
  availability: "Open to select consulting engagements"
};

export const metrics = [
  { value: "4.7+", label: "Years in ServiceNow" },
  { value: "02", label: "Enterprise ecosystems" },
  { value: "E2E", label: "Architecture to delivery" },
  { value: "Global", label: "Collaboration mindset" }
];

export const capabilities = [
  { group: "ServiceNow architecture", items: ["Platform architecture", "ITSM · CSM · HRSD", "CMDB & CSDM", "ITOM · Discovery · Event Management", "IRM · GRC · SecOps"] },
  { group: "Engineering & automation", items: ["JavaScript & Glide APIs", "Flow Designer & IntegrationHub", "Scripted REST & platform APIs", "UI Builder & Configurable Workspace", "Performance & platform governance"] },
  { group: "Enterprise integration", items: ["REST / SOAP integrations", "OAuth 2.0 & identity patterns", "Boomi & integration platforms", "Microsoft Graph & Teams", "AWS S3 & enterprise services"] },
  { group: "Salesforce ecosystem", items: ["Salesforce development", "Apex & Lightning", "API integrations", "Workflow automation", "Cross-platform solutions"] }
];

export const services = [
  { number: "01", title: "Architecture & advisory", desc: "Architecture reviews, solution design, technical direction and implementation roadmaps.", tags: ["Platform strategy", "Solution design", "Technical governance"] },
  { number: "02", title: "ServiceNow engineering", desc: "Build and extend enterprise workflows with maintainability, security and scale in mind.", tags: ["ITSM / CSM / HRSD", "CMDB / CSDM", "ITOM"] },
  { number: "03", title: "Integration engineering", desc: "Connect platforms and enterprise systems through secure, observable integration patterns.", tags: ["REST / SOAP", "OAuth 2.0", "IntegrationHub"] },
  { number: "04", title: "Salesforce development", desc: "Develop platform capabilities and integrations that support connected business processes.", tags: ["Apex", "Lightning", "APIs"] },
  { number: "05", title: "Platform optimization", desc: "Improve platform health, performance, data quality, automation and engineering standards.", tags: ["Health checks", "Performance", "Governance"] },
  { number: "06", title: "AI & intelligent workflows", desc: "Explore practical AI-enabled engineering and workflow automation opportunities.", tags: ["AI use cases", "Automation", "Guardrails"] }
];

export const projects = [
  {
    id: "api-governance", category: "Integration", title: "Enterprise API governance",
    summary: "A governance-focused approach to observing and managing API traffic across an enterprise platform ecosystem.",
    challenge: "Establish visibility and governance for API consumption while evaluating platform-native and integration-platform capabilities.",
    approach: "Compared API management patterns, authentication approaches, request telemetry and operational controls. Designed a proof-of-concept approach that focused on governing APIs rather than relocating API implementation.",
    outcome: "Created a structured basis for architecture decisions, operational ownership and future API governance controls.",
    stack: ["ServiceNow", "Boomi", "REST APIs", "OAuth 2.0"],
    note: "Illustrative summary. Replace with an approved, client-safe case study and validated outcomes."
  },
  {
    id: "cmdb-data", category: "Platform", title: "CMDB & data quality engineering",
    summary: "Improving confidence in configuration data through disciplined data management and platform controls.",
    challenge: "Enterprise CMDB initiatives require consistent class models, identification, reconciliation and lifecycle controls.",
    approach: "Applied CMDB/CSDM principles, reviewed data ingestion patterns and considered governance checks for class alignment and data quality.",
    outcome: "A repeatable engineering approach for improving CMDB reliability and supporting downstream service operations.",
    stack: ["ServiceNow CMDB", "CSDM", "IRE", "IntegrationHub"],
    note: "Illustrative summary. Replace with an approved, client-safe case study and validated outcomes."
  },
  {
    id: "workflow-automation", category: "Automation", title: "Enterprise workflow automation",
    summary: "Designing reliable automation across enterprise workflows and connected systems.",
    challenge: "Automations need clear ownership, secure authentication, resilient error handling and supportable operations.",
    approach: "Used flow design, integration patterns, structured logging and failure handling to shape maintainable workflows.",
    outcome: "A reusable design approach that balances automation speed with operational resilience.",
    stack: ["Flow Designer", "IntegrationHub", "REST", "Microsoft Graph"],
    note: "Illustrative summary. Replace with an approved, client-safe case study and validated outcomes."
  }
];

export const certifications = [
  { name: "CIS – Data Foundations", issuer: "ServiceNow", status: "Completed" },
  { name: "Certified Technical Architect learning path", issuer: "ServiceNow", status: "In progress" },
  { name: "ServiceNow platform learning", issuer: "ServiceNow", status: "Continuous learning" }
];

export const testimonials = [
  { quote: "Add a genuine recommendation here. Keep the wording exactly as approved by the person providing it.", person: "Colleague / stakeholder", context: "Professional feedback" },
  { quote: "Add another approved testimonial highlighting delivery, technical judgement or collaboration.", person: "Project stakeholder", context: "Project feedback" }
];