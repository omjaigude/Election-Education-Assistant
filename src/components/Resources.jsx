import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-outline-variant rounded-xl mb-sm bg-surface-container-lowest overflow-hidden transition-colors hover:border-primary">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-md py-sm flex justify-between items-center text-left"
      >
        <span className="font-headline-sm text-headline-sm text-primary">{question}</span>
        <span className="material-symbols-outlined text-primary transition-transform duration-300" style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
          expand_more
        </span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="px-md pb-md"
          >
            <p className="font-body-md text-on-surface-variant pt-xs border-t border-slate-100">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Resources = () => {
  return (
    <main className="max-w-[1280px] mx-auto px-8 py-xl">
      {/* Hero Section */}
      <section className="mb-xl max-w-3xl text-center mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-headline-lg text-headline-lg mb-md text-primary">Election Resources</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Empower yourself with knowledge. Access official documents, understand complex terminology, and find answers to common questions about the electoral process.
          </p>
        </motion.div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter mb-xl">
        {/* Left Column: FAQs & Glossary */}
        <div className="lg:col-span-8 space-y-xl">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-xs mb-md">
              <span className="material-symbols-outlined text-primary text-3xl">menu_book</span>
              <h2 className="font-headline-md text-headline-md">Civic Glossary</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-sm">
              <div className="bg-surface-container-low p-md rounded-xl border border-outline-variant hover:border-primary transition-colors">
                <h3 className="font-label-lg text-primary mb-xs">Absentee Ballot</h3>
                <p className="font-body-sm text-on-surface-variant">A vote cast by someone who is unable or unwilling to attend the official polling station to which the voter is normally allocated.</p>
              </div>
              <div className="bg-surface-container-low p-md rounded-xl border border-outline-variant hover:border-primary transition-colors">
                <h3 className="font-label-lg text-primary mb-xs">Canvassing</h3>
                <p className="font-body-sm text-on-surface-variant">The official process of determining the validity of the votes cast and making the results of an election official.</p>
              </div>
              <div className="bg-surface-container-low p-md rounded-xl border border-outline-variant hover:border-primary transition-colors">
                <h3 className="font-label-lg text-primary mb-xs">Provisional Ballot</h3>
                <p className="font-body-sm text-on-surface-variant">Used to record a vote when there are questions about a given voter's eligibility that must be resolved before the vote can count.</p>
              </div>
              <div className="bg-surface-container-low p-md rounded-xl border border-outline-variant hover:border-primary transition-colors">
                <h3 className="font-label-lg text-primary mb-xs">Gerrymandering</h3>
                <p className="font-body-sm text-on-surface-variant">The practice of drawing boundaries of electoral districts in a way that gives one political party an unfair advantage.</p>
              </div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-xs mb-md">
              <span className="material-symbols-outlined text-primary text-3xl">help_outline</span>
              <h2 className="font-headline-md text-headline-md">Frequently Asked Questions</h2>
            </div>
            <div>
              <FAQItem 
                question="Do I need to show ID to vote?" 
                answer="Voter ID requirements vary strictly by state. Some states require a photo ID (like a driver's license or passport), others accept non-photo IDs (like a bank statement or utility bill), and some require no ID at the polling place if you are already registered." 
              />
              <FAQItem 
                question="Can I vote if I have a criminal record?" 
                answer="In many states, yes. Your voting rights depend heavily on the state you live in and the nature of your conviction. Some states automatically restore voting rights upon release, while others require a formal pardon." 
              />
              <FAQItem 
                question="What if I'm a college student living out of state?" 
                answer="As a college student, you typically have the choice to register to vote either at your home address (and vote via absentee ballot) or at your college address, depending on state residency laws. You cannot be registered in both." 
              />
            </div>
          </motion.section>
        </div>

        {/* Right Column: Quick Links & Downloads */}
        <div className="lg:col-span-4 space-y-md">
          <motion.div 
            className="bg-primary-container text-on-primary p-lg rounded-xl"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="material-symbols-outlined text-4xl mb-sm text-white">link</span>
            <h2 className="font-headline-sm text-headline-sm mb-sm text-white">Official Portals</h2>
            <div className="space-y-3">
              <a href="https://vote.gov" target="_blank" rel="noreferrer" className="flex items-center justify-between bg-white/10 p-sm rounded hover:bg-white/20 transition-colors border border-white/20">
                <span className="font-label-lg text-white">Vote.gov Registration</span>
                <span className="material-symbols-outlined text-sm text-white">open_in_new</span>
              </a>
              <a href="https://www.eac.gov/" target="_blank" rel="noreferrer" className="flex items-center justify-between bg-white/10 p-sm rounded hover:bg-white/20 transition-colors border border-white/20">
                <span className="font-label-lg text-white">Election Assistance Comm.</span>
                <span className="material-symbols-outlined text-sm text-white">open_in_new</span>
              </a>
              <a href="https://www.fec.gov/" target="_blank" rel="noreferrer" className="flex items-center justify-between bg-white/10 p-sm rounded hover:bg-white/20 transition-colors border border-white/20">
                <span className="font-label-lg text-white">Federal Election Comm.</span>
                <span className="material-symbols-outlined text-sm text-white">open_in_new</span>
              </a>
            </div>
          </motion.div>

          <motion.div 
            className="bg-surface-container-highest border border-outline-variant p-lg rounded-xl"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <span className="material-symbols-outlined text-primary text-3xl mb-sm">download</span>
            <h2 className="font-headline-sm text-headline-sm mb-sm">Downloadable Guides</h2>
            <ul className="space-y-4">
              <li>
                <a href="#" className="group flex items-start gap-sm">
                  <div className="w-10 h-10 rounded bg-secondary-container flex items-center justify-center text-primary-container group-hover:bg-primary group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined">picture_as_pdf</span>
                  </div>
                  <div>
                    <h4 className="font-label-lg text-primary group-hover:underline">Voter Rights Pocket Guide</h4>
                    <p className="text-body-sm text-on-surface-variant">PDF • 1.2 MB</p>
                  </div>
                </a>
              </li>
              <li>
                <a href="#" className="group flex items-start gap-sm">
                  <div className="w-10 h-10 rounded bg-secondary-container flex items-center justify-center text-primary-container group-hover:bg-primary group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined">picture_as_pdf</span>
                  </div>
                  <div>
                    <h4 className="font-label-lg text-primary group-hover:underline">Accessibility Handbook</h4>
                    <p className="text-body-sm text-on-surface-variant">PDF • 3.4 MB</p>
                  </div>
                </a>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default Resources;
