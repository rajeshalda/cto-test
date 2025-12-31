"use client";

import { Cloud, Code, Zap, Shield } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: <Cloud className="w-8 h-8" />,
      title: "Cloud Architecture",
      description: "Designing and implementing scalable, highly available cloud infrastructures across multiple platforms.",
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Infrastructure as Code",
      description: "Automating infrastructure deployment using Terraform, CloudFormation, and ARM templates.",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "DevOps & CI/CD",
      description: "Building robust CI/CD pipelines and implementing DevOps best practices for streamlined delivery.",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Security & Compliance",
      description: "Implementing security best practices and ensuring compliance with industry standards.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            As a passionate Cloud Engineer, I specialize in designing and implementing cloud-native solutions
            that drive business value. With extensive experience across AWS, Azure, and GCP, I help organizations
            transform their infrastructure and accelerate their cloud journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-xl shadow-lg hover:shadow-2xl transition-shadow"
            >
              <div className="text-blue-600 dark:text-blue-400 mb-4">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">5+</div>
              <div className="text-blue-100">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-blue-100">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">10+</div>
              <div className="text-blue-100">Certifications</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
