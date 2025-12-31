"use client";

import { Mail, Linkedin, Github, Twitter, MapPin } from "lucide-react";

export default function Contact() {
  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      label: "Email",
      value: "cloud.engineer@example.com",
      link: "mailto:cloud.engineer@example.com",
    },
    {
      icon: <Linkedin className="w-6 h-6" />,
      label: "LinkedIn",
      value: "linkedin.com/in/cloudengineer",
      link: "https://linkedin.com",
    },
    {
      icon: <Github className="w-6 h-6" />,
      label: "GitHub",
      value: "github.com/cloudengineer",
      link: "https://github.com",
    },
    {
      icon: <Twitter className="w-6 h-6" />,
      label: "Twitter",
      value: "@cloudengineer",
      link: "https://twitter.com",
    },
  ];

  return (
    <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Interested in working together or discussing cloud architecture? Feel free to reach out
            through any of the channels below. I&apos;m always open to new opportunities and collaborations.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {contactInfo.map((item, index) => (
              <a
                key={index}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-shadow flex items-center gap-4 group"
              >
                <div className="text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div>
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                    {item.label}
                  </div>
                  <div className="text-gray-900 dark:text-white font-medium">
                    {item.value}
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 md:p-12 text-center text-white">
            <MapPin className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Location</h3>
            <p className="text-blue-100 mb-6">
              San Francisco Bay Area, CA
              <br />
              Open to remote opportunities worldwide
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                Available for Freelance
              </span>
              <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                Open to Full-time
              </span>
              <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                Consulting Available
              </span>
            </div>
          </div>

          <div className="mt-12 text-center">
            <a
              href="mailto:cloud.engineer@example.com"
              className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
            >
              <Mail className="w-5 h-5" />
              Send me an email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
