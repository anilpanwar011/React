import React, { useState } from 'react';
import './App.css';
import { FaPlus, FaMinus } from 'react-icons/fa';

function App() {
  const [activeIndex, setActiveIndex] = useState(null);

  let faqData = [
    {
      id: 1,
      question: "What does FAQ mean?",
      answer: "FAQ stands for Frequently Asked Questions. It’s a list of common questions and answers on a specific topic."
    },
    {
      id: 2,
      question: "Why are FAQs important?",
      answer: "FAQs help users quickly find answers to common questions without needing to contact support."
    },
    {
      id: 3,
      question: "Where can I find the FAQ section?",
      answer: "Usually, the FAQ section is located at the bottom of the website or under the help/support menu."
    },
    {
      id: 4,
      question: "Can I ask a question not listed in the FAQ?",
      answer: "Yes, if your question is not listed, you can usually contact support or submit your query through a form."
    },
    {
      id: 5,
      question: "How often is the FAQ updated?",
      answer: "FAQs are updated regularly based on new questions from users and product changes."
    },
    {
      id: 6,
      question: "Are FAQs the same as customer support?",
      answer: "Not exactly. FAQs are self-service tools, while customer support provides personalized assistance."
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <div className="max-w-[1200px] mx-auto mt-[50px]">
      <h1 className='text-white text-[22px] font-bold'>Frequently Asked Questions</h1>

      <div className="allfaq mt-[20px]">
        {faqData.map((v, i) => (
          <div key={v.id} className="row text-white my-5">
            <h1
              className='relative bg-[#414141] p-[10px] font-bold border-b border-bottom-[white] cursor-pointer'
              onClick={() => toggleFAQ(i)}
            >
              {v.id}. {v.question}
              <span className='absolute right-2 top-3'>
                {activeIndex === i ? <FaMinus /> : <FaPlus />}
              </span>
            </h1>

            {activeIndex === i && (
              <p className='bg-[#414141] p-[15px]'>
                {v.answer}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
