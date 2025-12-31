"use client";

export default function Skills() {
  const skillCategories = [
    {
      category: "Cloud Platforms",
      skills: [
        { name: "Amazon Web Services (AWS)", level: 95 },
        { name: "Microsoft Azure", level: 90 },
        { name: "Google Cloud Platform (GCP)", level: 85 },
        { name: "DigitalOcean", level: 80 },
      ],
    },
    {
      category: "Container & Orchestration",
      skills: [
        { name: "Kubernetes", level: 95 },
        { name: "Docker", level: 95 },
        { name: "Helm", level: 90 },
        { name: "Amazon EKS/ECS", level: 90 },
      ],
    },
    {
      category: "Infrastructure as Code",
      skills: [
        { name: "Terraform", level: 95 },
        { name: "AWS CloudFormation", level: 90 },
        { name: "ARM Templates", level: 85 },
        { name: "Pulumi", level: 80 },
      ],
    },
    {
      category: "CI/CD & DevOps",
      skills: [
        { name: "GitHub Actions", level: 95 },
        { name: "GitLab CI/CD", level: 90 },
        { name: "Jenkins", level: 85 },
        { name: "ArgoCD", level: 90 },
      ],
    },
    {
      category: "Monitoring & Observability",
      skills: [
        { name: "Prometheus", level: 90 },
        { name: "Grafana", level: 90 },
        { name: "ELK Stack", level: 85 },
        { name: "DataDog", level: 85 },
      ],
    },
    {
      category: "Programming & Scripting",
      skills: [
        { name: "Python", level: 90 },
        { name: "Bash/Shell", level: 95 },
        { name: "Go", level: 80 },
        { name: "YAML/JSON", level: 95 },
      ],
    },
  ];

  const certifications = [
    "AWS Certified Solutions Architect - Professional",
    "AWS Certified DevOps Engineer - Professional",
    "Azure Solutions Architect Expert",
    "Google Cloud Professional Cloud Architect",
    "Certified Kubernetes Administrator (CKA)",
    "Certified Kubernetes Application Developer (CKAD)",
    "HashiCorp Certified: Terraform Associate",
  ];

  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Comprehensive expertise across cloud platforms, DevOps tools, and modern infrastructure technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-xl p-8 shadow-lg"
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                {category.category}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-700 dark:text-gray-300 font-medium">
                        {skill.name}
                      </span>
                      <span className="text-blue-600 dark:text-blue-400 font-semibold">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2.5">
                      <div
                        className="bg-gradient-to-r from-blue-600 to-purple-600 h-2.5 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 md:p-12">
          <h3 className="text-3xl font-bold text-white mb-8 text-center">
            Certifications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-4 flex items-center gap-3"
              >
                <div className="flex-shrink-0 w-2 h-2 bg-white rounded-full"></div>
                <span className="text-white font-medium">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
