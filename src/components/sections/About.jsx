import { Code, LayoutTemplate, Server, Brain } from "lucide-react";
import { RevealOnScroll } from "../RevealOnScroll";

const SKILL_GROUPS = [
  {
    title: "Languages",
    icon: <Code size={20} className="text-blue-400" aria-hidden="true" />,
    skills: ["C++", "Python", "Java", "JavaScript", "C", "SQL"],
  },
  {
    title: "Frontend",
    icon: <LayoutTemplate size={20} className="text-blue-400" aria-hidden="true" />,
    skills: ["React", "HTML", "CSS", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Backend & Databases",
    icon: <Server size={20} className="text-blue-400" aria-hidden="true" />,
    skills: ["Node.js", "Express", "MongoDB", "Oracle"],
  },
  {
    title: "ML & Tools",
    icon: <Brain size={20} className="text-blue-400" aria-hidden="true" />,
    skills: ["Deep Learning", "NLP", "Docker", "Git", "Azure", "ELK Stack"],
  },
];

export const About = () => {
  return (
    <section id="skills" className="flex items-center justify-center py-20">
      <RevealOnScroll>
        <div className="max-w-3xl mx-auto px-4 text-left">
          {/* SECTION TITLE */}
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            Skills
          </h2>

          {/* SKILL CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SKILL_GROUPS.map(({ title, icon, skills }) => (
              <div
                key={title}
                className="rounded-xl p-5 border border-white/10 bg-[#0d0d0d] hover:border-blue-500/30 hover:shadow-[0_0_15px_rgba(59,130,246,0.15)] transition-all"
              >
                <h3 className="flex items-center gap-2 text-lg font-semibold text-white mb-4">
                  {icon}
                  {title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-blue-500/15 text-blue-300 px-3 py-1 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* EDUCATION */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
              Education
            </h3>
            <div id="education" className="grid grid-cols-1 gap-6">
              <div className="p-6 rounded-xl bg-[#0d0d0d] border border-white/10 hover:border-blue-500/30 hover:shadow-[0_0_15px_rgba(59,130,246,0.15)] transition-all text-left">
                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-gray-100 mb-1">
                    MKSSS Cummins College of Engineering, Pune
                  </h2>
                  <p className="text-gray-300">M.Tech in Computer Engineering</p>
                  <p className="text-gray-500 text-sm mt-1">Aug 2026 – May 2028</p>
                </div>

                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-gray-100 mb-1">
                    Vishwakarma Institute of Technology, Pune
                  </h2>
                  <p className="text-gray-300">B.Tech in Computer Engineering</p>
                  <p className="text-gray-400 text-sm mt-1">CPI: 8.92/10</p>
                  <p className="text-gray-500 text-sm">2018 – 2022</p>
                </div>
              </div>
            </div>
          </div>

          {/* WORK EXPERIENCE */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
              Work Experience
            </h3>
            <div id="experience" className="grid grid-cols-1 gap-6">
              <div className="p-6 rounded-xl bg-[#0d0d0d] border border-white/10 hover:border-blue-500/30 hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] transition-all text-left">
                <div className="space-y-10">
                  {/* Kyndryl – Data Role */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-100">
                      Kyndryl Solutions, Bangalore — Senior Associate
                    </h4>
                    <p className="text-sm text-gray-400 mb-3">Jun 2024 – Oct 2024</p>
                    <ul className="list-disc list-inside space-y-1 text-gray-300 pl-0">
                      <li>Analyzed large datasets to generate insights.</li>
                      <li>Used Kibana, Elastic, Logstash, SQL, Python, Excel.</li>
                      <li>Developed dashboards for strategic decisions.</li>
                      <li>Ensured high data accuracy and validation.</li>
                    </ul>
                  </div>

                  {/* Kyndryl – IAM Role */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-100">
                      Kyndryl Solutions, Bangalore — Senior Associate
                    </h4>
                    <p className="text-sm text-gray-400 mb-3">Aug 2022 – Aug 2024</p>
                    <ul className="list-disc list-inside space-y-1 text-gray-300 pl-0">
                      <li>Managed User Identity & Access in Linux environments.</li>
                      <li>Worked with Active Directory, Azure, EMC.</li>
                      <li>Performed QA for business continuity.</li>
                      <li>Automated tasks via Python & Power Automate.</li>
                      <li>Tools: ServiceNow, Quest ARS, Azure, AD, Exchange, O365.</li>
                    </ul>
                  </div>

                  {/* Emerson – Internship */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-100">
                      Emerson Automation Solutions, Pune — Web Developer Intern
                    </h4>
                    <p className="text-sm text-gray-400 mb-3">Aug 2021 – Jan 2022</p>
                    <ul className="list-disc list-inside space-y-1 text-gray-300 pl-0">
                      <li>Designed Configurator Health Checkup Tool.</li>
                      <li>Built real-time dashboard using global server data.</li>
                      <li>Tech: Java, HTML, CSS, JavaScript, SQL.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
