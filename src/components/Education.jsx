import { motion } from "framer-motion";

const education = [
  {
    year: "2024 - Present",
    title: "B.Tech in Computer Science Engineering & Artificial Intelligence",
    college: "ABES Engineering College",
    desc:
      "Currently pursuing B.Tech with focus on frontend development, DSA and modern web technologies.",
    percentage: "Pursuing",
    progress: "85%",
    color: "from-cyan-500 to-blue-500",
  },

  {
    year: "2022 - 2024",
    title: "Diploma In Information Technology",
    college: "BTEUP",
    desc:
      "Completed diploma with strong understanding of programming, web development and computer fundamentals.",
    percentage: "70.8%",
    
    color: "from-purple-500 to-pink-500",
  },

  {
    year: "2020 - 2021",
    title: "Intermediate (12th)",
    college: "UPMSP Board",
    desc:
      "Completed higher secondary education with science stream and computer science subjects.",
    percentage: "73.4%",
    progress: "73.4%",
    color: "from-orange-500 to-yellow-500",
  },

  {
    year: "2018 - 2019",
    title: "High School (10th)",
    college: "UPMSP Board",
    desc:
      "Completed high school education with strong interest in technology and computers.",
    percentage: "77.7%",
    progress: "77.7%",
    color: "from-green-500 to-emerald-500",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative py-20 sm:py-28 bg-[#050816] text-white overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] bg-cyan-500/10 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] bg-purple-500/10 blur-[120px] rounded-full"></div>

      {/* Grid */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] bg-[size:45px_45px]"></div>

      {/* Heading */}
      <div className="text-center mb-16 sm:mb-20 relative z-10 px-4">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
          Education
        </h2>

        <p className="text-gray-400 mt-4 text-sm sm:text-base">
          My academic journey and achievements
        </p>
      </div>

      {/* Timeline */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Timeline Line */}
        <div className="absolute left-3 sm:left-6 md:left-1/2 top-0 h-full w-[3px] bg-[#111827] rounded-full md:-translate-x-1/2"></div>

        {education.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className={`relative flex flex-col md:flex-row items-start md:items-center mb-14 sm:mb-20 ${
              index % 2 === 0
                ? "md:justify-start"
                : "md:justify-end"
            }`}
          >
            {/* Dot */}
            <div
              className={`absolute left-0 sm:left-3 md:left-1/2
              w-6 h-6 sm:w-8 sm:h-8
              rounded-full bg-gradient-to-r ${item.color}
              border-4 border-[#050816]
              md:-translate-x-1/2 shadow-2xl`}
            ></div>

            {/* Card */}
            <div
              className="
                ml-10 sm:ml-16 md:ml-0
                w-[calc(100%-50px)] sm:w-[calc(100%-80px)] md:w-[45%]
                bg-[#101828]/90
                border border-cyan-500/10
                backdrop-blur-xl
                rounded-3xl
                p-5 sm:p-7 md:p-8
                shadow-2xl
                hover:border-cyan-400/30
                transition duration-500
                overflow-hidden
              "
            >
              {/* Year */}
              <div
                className={`inline-block px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-gradient-to-r ${item.color}`}
              >
                {item.year}
              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mt-5 sm:mt-6 leading-snug">
                {item.title}
              </h3>

              {/* College */}
              <p className="text-cyan-400 mt-2 text-sm sm:text-base">
                {item.college}
              </p>

              {/* Description */}
              <p className="text-gray-400 leading-6 sm:leading-7 mt-5 text-sm sm:text-base">
                {item.desc}
              </p>

              {/* Percentage */}
              <div className="mt-6 flex justify-between items-center">
                <span className="text-gray-400 text-sm sm:text-base">
                  Percentage
                </span>

                <span className="text-white font-semibold text-sm sm:text-base">
                  {item.percentage}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="mt-5">
                <div className="w-full h-2 sm:h-3 rounded-full bg-[#1e293b] overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${item.color}`}
                    style={{
                      width: item.progress,
                    }}
                  ></div>
                </div>

                <div className="flex justify-between text-xs sm:text-sm text-gray-400 mt-3">
                  <span>Academic Score</span>

                  <span>{item.progress}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}