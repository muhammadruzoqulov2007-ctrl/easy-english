"use client";
import { useState } from "react";
import { CheckCircle, XCircle } from "lucide-react";

const passageData: Record<string, {
  title: string;
  text: string;
  questions: { id: number; question: string; options: string[]; correct: number; type: string }[];
}> = {
  "1": {
    title: "The History of the Internet",
    text: `The Internet, as we know it today, has a fascinating history that spans several decades. Its origins can be traced back to the late 1960s when the United States Department of Defense developed ARPANET (Advanced Research Projects Agency Network). This early network was designed to allow researchers at different universities to share information and resources.

In the 1970s, the development of TCP/IP (Transmission Control Protocol/Internet Protocol) by Vint Cerf and Bob Kahn provided the foundation for modern internet communication. This protocol allowed different computer networks to communicate with each other seamlessly.

The 1980s saw significant expansion as more universities and research institutions joined the network. Tim Berners-Lee's invention of the World Wide Web in 1989 at CERN revolutionized how people accessed information online. The Web made the Internet accessible to the general public by providing a user-friendly interface.

By the 1990s, the Internet had become a commercial platform. Internet Service Providers (ISPs) began offering public access, and businesses rushed to establish an online presence. Email became a primary means of communication, and e-commerce began to emerge.

Today, the Internet connects billions of people worldwide, enabling instant communication, online shopping, social media, streaming services, and countless other applications that have transformed modern society.`,
    questions: [
      {
        id: 1,
        question: "When was ARPANET developed?",
        options: ["1950s", "1960s", "1970s", "1980s"],
        correct: 1,
        type: "multiple-choice",
      },
      {
        id: 2,
        question: "Who invented the World Wide Web?",
        options: ["Vint Cerf", "Bob Kahn", "Tim Berners-Lee", "Bill Gates"],
        correct: 2,
        type: "multiple-choice",
      },
      {
        id: 3,
        question: "TCP/IP was developed in the 1970s.",
        options: ["True", "False", "Not Given"],
        correct: 0,
        type: "true-false",
      },
      {
        id: 4,
        question: "The World Wide Web was invented at MIT.",
        options: ["True", "False", "Not Given"],
        correct: 1,
        type: "true-false",
      },
      {
        id: 5,
        question: "In which decade did the Internet become a commercial platform?",
        options: ["1970s", "1980s", "1990s", "2000s"],
        correct: 2,
        type: "multiple-choice",
      },
    ],
  },
  "2": {
    title: "Climate Change and Its Effects",
    text: `Climate change refers to long-term shifts in global temperatures and weather patterns. While some climate change occurs naturally, since the mid-20th century, human activities have been the main driver of climate change, primarily due to the burning of fossil fuels like coal, oil, and gas.

The effects of climate change are already being felt worldwide. Rising temperatures are causing glaciers to melt and sea levels to rise, threatening coastal communities. Extreme weather events such as hurricanes, droughts, and floods are becoming more frequent and intense.

Scientists warn that without significant reduction in greenhouse gas emissions, global temperatures could rise by 1.5 to 4°C by the end of this century. This would have devastating consequences for ecosystems, agriculture, and human health.

International efforts to combat climate change include the Paris Agreement, signed by nearly 200 countries in 2015, which aims to limit global warming to well below 2°C above pre-industrial levels. Renewable energy sources such as solar and wind power are being rapidly developed as alternatives to fossil fuels.

Individual actions also play a role: reducing energy consumption, using public transportation, adopting plant-based diets, and supporting sustainable businesses can collectively make a significant difference.`,
    questions: [
      {
        id: 1,
        question: "What is the main driver of climate change since the mid-20th century?",
        options: ["Natural factors", "Human activities", "Volcanic eruptions", "Solar changes"],
        correct: 1,
        type: "multiple-choice",
      },
      {
        id: 2,
        question: "The Paris Agreement was signed in 2015.",
        options: ["True", "False", "Not Given"],
        correct: 0,
        type: "true-false",
      },
      {
        id: 3,
        question: "How much could temperatures rise by end of century without action?",
        options: ["0.5 to 1°C", "1.5 to 4°C", "5 to 8°C", "10 to 12°C"],
        correct: 1,
        type: "multiple-choice",
      },
    ],
  },
  "3": {
    title: "The Psychology of Decision Making",
    text: `Decision making is a fundamental cognitive process that influences every aspect of our lives. Psychologists have long studied how humans make choices, and their findings reveal that our decision-making process is far more complex—and often more irrational—than we might assume.

Daniel Kahneman, Nobel Prize-winning psychologist, proposed the dual-process theory, which suggests that humans use two systems of thinking. System 1 is fast, automatic, and emotional, while System 2 is slow, deliberate, and logical. Many of our everyday decisions are made by System 1, often leading to cognitive biases.

Common cognitive biases include confirmation bias (seeking information that confirms existing beliefs), anchoring bias (over-relying on the first piece of information encountered), and the sunk cost fallacy (continuing an endeavor because of previously invested resources, even when it's no longer beneficial).

Research shows that too many choices can actually lead to decision paralysis—a phenomenon known as the "paradox of choice." When faced with numerous options, people often feel overwhelmed and may make poorer decisions or avoid deciding altogether.

Understanding these psychological principles can help individuals and organizations design better decision-making processes, avoid common pitfalls, and ultimately make more rational, beneficial choices.`,
    questions: [
      {
        id: 1,
        question: "Who proposed the dual-process theory?",
        options: ["Sigmund Freud", "Daniel Kahneman", "Carl Jung", "B.F. Skinner"],
        correct: 1,
        type: "multiple-choice",
      },
      {
        id: 2,
        question: "System 1 thinking is slow and deliberate.",
        options: ["True", "False", "Not Given"],
        correct: 1,
        type: "true-false",
      },
      {
        id: 3,
        question: "What is the 'paradox of choice'?",
        options: [
          "Having no choices leads to paralysis",
          "Too many choices can lead to decision paralysis",
          "Making choices requires too much energy",
          "Choices are rarely rational",
        ],
        correct: 1,
        type: "multiple-choice",
      },
    ],
  },
  "4": {
    title: "Renewable Energy Sources",
    text: `Renewable energy comes from natural sources that are replenished constantly. Solar, wind, hydropower, and geothermal energy are the most widely used. Unlike fossil fuels, they produce little to no greenhouse gas emissions during operation.

Solar panels convert sunlight into electricity and have become increasingly affordable. Wind turbines harness the kinetic energy of wind. Hydropower uses flowing water to generate electricity and is one of the oldest and largest renewable sources globally.

The global shift to renewables is accelerating. In 2023, renewable energy accounted for over 30% of global electricity generation. Many countries have set ambitious targets to reach 100% renewable electricity within the next few decades.

However, challenges remain. Renewable energy is intermittent—the sun doesn't always shine and the wind doesn't always blow. This requires investment in energy storage solutions like batteries and grid improvements to ensure reliable supply.

Despite these challenges, the economic case for renewables is strong. Costs have fallen dramatically over the past decade, making solar and wind cheaper than coal in most parts of the world.`,
    questions: [
      {
        id: 1,
        question: "Which of these is NOT a renewable energy source?",
        options: ["Solar", "Wind", "Natural gas", "Geothermal"],
        correct: 2,
        type: "multiple-choice",
      },
      {
        id: 2,
        question: "Renewable energy accounted for over 30% of global electricity in 2023.",
        options: ["True", "False", "Not Given"],
        correct: 0,
        type: "true-false",
      },
      {
        id: 3,
        question: "What is a major challenge of renewable energy?",
        options: ["High cost", "Intermittency", "Pollution", "Scarcity"],
        correct: 1,
        type: "multiple-choice",
      },
    ],
  },
  "5": {
    title: "Urban Planning in the 21st Century",
    text: `Urban planning shapes the physical, social, and economic environments of cities. In the 21st century, planners face unprecedented challenges: rapid urbanization, climate change, housing affordability, and the need for sustainable infrastructure.

Smart cities use technology to improve urban services. Sensors collect data on traffic, air quality, and energy use, allowing city managers to respond in real time. Singapore and Amsterdam are frequently cited as leaders in smart city development.

Transit-oriented development (TOD) focuses on building dense, walkable communities around public transportation hubs. This approach reduces car dependency, lowers emissions, and creates vibrant neighborhood centers.

Green infrastructure—parks, urban forests, green roofs—helps cities adapt to climate change by absorbing stormwater, reducing urban heat islands, and improving air quality. Cities like Copenhagen have integrated green infrastructure into core planning policies.

The future of urban planning must balance efficiency with equity, ensuring that the benefits of well-designed cities are accessible to all residents, not just the wealthy.`,
    questions: [
      {
        id: 1,
        question: "Which city is cited as a leader in smart city development?",
        options: ["Tokyo", "New York", "Singapore", "London"],
        correct: 2,
        type: "multiple-choice",
      },
      {
        id: 2,
        question: "TOD stands for Transit-Oriented Development.",
        options: ["True", "False", "Not Given"],
        correct: 0,
        type: "true-false",
      },
      {
        id: 3,
        question: "Green roofs are an example of green infrastructure.",
        options: ["True", "False", "Not Given"],
        correct: 0,
        type: "true-false",
      },
    ],
  },
  "6": {
    title: "The Benefits of Exercise",
    text: `Regular physical exercise is one of the most powerful tools for improving both physical and mental health. Research consistently shows that people who exercise regularly live longer, healthier lives.

Physical benefits include improved cardiovascular health, stronger muscles and bones, better weight management, and reduced risk of chronic diseases such as type 2 diabetes, heart disease, and certain cancers.

Mental health benefits are equally significant. Exercise stimulates the release of endorphins, chemicals in the brain that act as natural mood elevators. Studies show regular exercise reduces symptoms of depression and anxiety, improves sleep quality, and enhances cognitive function.

The World Health Organization recommends adults get at least 150 minutes of moderate-intensity aerobic activity per week, or 75 minutes of vigorous-intensity activity. Strength training should be performed at least twice a week.

Even small amounts of exercise are beneficial. A 10-minute walk can boost mood and energy levels. The key is consistency—making physical activity a regular part of daily life rather than an occasional event.`,
    questions: [
      {
        id: 1,
        question: "What chemicals does exercise stimulate in the brain?",
        options: ["Serotonin", "Dopamine", "Endorphins", "Cortisol"],
        correct: 2,
        type: "multiple-choice",
      },
      {
        id: 2,
        question: "WHO recommends 200 minutes of moderate exercise per week.",
        options: ["True", "False", "Not Given"],
        correct: 1,
        type: "true-false",
      },
      {
        id: 3,
        question: "Strength training should be done at least twice a week.",
        options: ["True", "False", "Not Given"],
        correct: 0,
        type: "true-false",
      },
    ],
  },
};

export default function ReadingExercise({ params }: { params: { id: string } }) {
  const data = passageData[params.id];
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!data) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <p className="text-gray-500">Passage topilmadi.</p>
      </div>
    );
  }

  const score = submitted
    ? data.questions.filter((q) => answers[q.id] === q.correct).length
    : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">{data.title}</h1>

      {/* Passage */}
      <div className="bg-gray-50 rounded-2xl p-6 mb-8 text-gray-700 leading-relaxed whitespace-pre-line">
        {data.text}
      </div>

      {/* Questions */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-gray-900">Savollar</h2>
        {data.questions.map((q, i) => (
          <div key={q.id} className="bg-white border border-gray-100 rounded-2xl p-6">
            <p className="font-medium text-gray-900 mb-4">
              {i + 1}. {q.question}
            </p>
            <div className="space-y-2">
              {q.options.map((option, idx) => {
                let cls = "border border-gray-200 rounded-xl px-4 py-3 text-sm cursor-pointer transition ";
                if (submitted) {
                  if (idx === q.correct) cls += "bg-green-50 border-green-500 text-green-700";
                  else if (answers[q.id] === idx) cls += "bg-red-50 border-red-500 text-red-700";
                  else cls += "text-gray-500";
                } else {
                  cls += answers[q.id] === idx
                    ? "bg-indigo-50 border-indigo-500 text-indigo-700"
                    : "hover:bg-gray-50 text-gray-700";
                }
                return (
                  <div
                    key={idx}
                    className={cls}
                    onClick={() => !submitted && setAnswers({ ...answers, [q.id]: idx })}
                  >
                    <span className="font-medium mr-2">{String.fromCharCode(65 + idx)}.</span>
                    {option}
                  </div>
                );
              })}
            </div>
            {submitted && (
              <div className={`mt-3 flex items-center gap-2 text-sm ${answers[q.id] === q.correct ? "text-green-600" : "text-red-600"}`}>
                {answers[q.id] === q.correct ? (
                  <><CheckCircle className="w-4 h-4" /> To&apos;g&apos;ri javob!</>
                ) : (
                  <><XCircle className="w-4 h-4" /> Noto&apos;g&apos;ri. To&apos;g&apos;ri: {q.options[q.correct]}</>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {!submitted ? (
        <button
          onClick={() => setSubmitted(true)}
          className="mt-8 w-full bg-indigo-600 text-white py-4 rounded-2xl font-semibold hover:bg-indigo-700 transition"
        >
          Tekshirish
        </button>
      ) : (
        <div className="mt-8 bg-indigo-50 border border-indigo-200 rounded-2xl p-6 text-center">
          <div className="text-4xl font-bold text-indigo-700 mb-2">
            {score}/{data.questions.length}
          </div>
          <p className="text-indigo-600 font-medium">
            {score === data.questions.length
              ? "Mukammal! Barcha savollar to'g'ri ✅"
              : score >= data.questions.length * 0.7
              ? "Yaxshi natija! 🎉"
              : "Ko'proq mashq qiling 💪"}
          </p>
        </div>
      )}
    </div>
  );
}
