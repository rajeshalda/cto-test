"use client";

import { ExternalLink, Github } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Multi-Region Kubernetes Cluster",
      description: "Designed and deployed a highly available Kubernetes cluster across multiple AWS regions with automated failover, handling 10M+ requests daily.",
      technologies: ["AWS", "Kubernetes", "Terraform", "Helm", "Prometheus"],
      highlights: [
        "99.99% uptime SLA",
        "50% cost reduction through spot instances",
        "Automated disaster recovery",
      ],
      github: "#",
      demo: "#",
    },
    {
      title: "Serverless Data Pipeline",
      description: "Built a fully serverless data processing pipeline on Azure, processing 5TB+ of data daily with real-time analytics and automated scaling.",
      technologies: ["Azure Functions", "Event Grid", "Cosmos DB", "Data Factory", "Power BI"],
      highlights: [
        "Real-time data processing",
        "60% cost savings vs traditional approach",
        "Automated data validation",
      ],
      github: "#",
      demo: "#",
    },
    {
      title: "CI/CD Pipeline Modernization",
      description: "Migrated legacy CI/CD processes to modern GitOps workflow using GitHub Actions and ArgoCD, reducing deployment time by 75%.",
      technologies: ["GitHub Actions", "ArgoCD", "Docker", "Kubernetes", "Terraform"],
      highlights: [
        "75% faster deployments",
        "Zero-downtime deployments",
        "Automated rollback capability",
      ],
      github: "#",
      demo: "#",
    },
    {
      title: "Multi-Cloud Infrastructure Platform",
      description: "Created a unified infrastructure management platform supporting AWS, Azure, and GCP using Terraform and custom tooling.",
      technologies: ["Terraform", "Python", "AWS", "Azure", "GCP"],
      highlights: [
        "Unified multi-cloud management",
        "Automated compliance checks",
        "Self-service infrastructure provisioning",
      ],
      github: "#",
      demo: "#",
    },
    {
      title: "Security & Compliance Automation",
      description: "Implemented automated security scanning and compliance monitoring across cloud infrastructure, reducing security incidents by 80%.",
      technologies: ["AWS Security Hub", "CloudWatch", "Lambda", "Terraform", "Python"],
      highlights: [
        "80% reduction in security incidents",
        "Automated remediation",
        "Real-time compliance reporting",
      ],
      github: "#",
      demo: "#",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            A selection of cloud infrastructure and DevOps projects showcasing expertise
            in building scalable, secure, and cost-effective solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-lg hover:shadow-2xl transition-shadow overflow-hidden"
            >
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {project.description}
                </p>
                
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Key Highlights:
                  </h4>
                  <ul className="space-y-1">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.github}
                    className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    <Github className="w-5 h-5" />
                    <span className="text-sm font-medium">Code</span>
                  </a>
                  <a
                    href={project.demo}
                    className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    <ExternalLink className="w-5 h-5" />
                    <span className="text-sm font-medium">Details</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
