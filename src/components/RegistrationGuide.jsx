import React from 'react';
import { motion } from 'framer-motion';

const RegistrationGuide = () => {
  return (
    <main className="max-w-[1280px] mx-auto px-8 py-xl">
      {/* Hero Section */}
      <header className="max-w-3xl mx-auto text-center mb-xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-headline-lg text-headline-lg text-primary mb-sm">Your Path to the Polls</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">Registering to vote is the first step in making your voice heard. Follow our clear, four-step guide to complete your registration with confidence.</p>
        </motion.div>
      </header>

      {/* Progress Indicator */}
      <div className="max-w-4xl mx-auto mb-lg">
        <motion.div 
          className="flex items-center justify-between px-4"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex flex-col items-center gap-xs">
            <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-bold">1</div>
            <span className="font-label-md text-on-primary-container">Eligibility</span>
          </div>
          <div className="h-[2px] flex-1 bg-primary-container mx-4"></div>
          <div className="flex flex-col items-center gap-xs">
            <div className="w-10 h-10 rounded-full border-2 border-outline text-outline flex items-center justify-center font-bold">2</div>
            <span className="font-label-md text-outline">Documents</span>
          </div>
          <div className="h-[2px] flex-1 bg-surface-container-highest mx-4"></div>
          <div className="flex flex-col items-center gap-xs">
            <div className="w-10 h-10 rounded-full border-2 border-outline text-outline flex items-center justify-center font-bold">3</div>
            <span className="font-label-md text-outline">Method</span>
          </div>
          <div className="h-[2px] flex-1 bg-surface-container-highest mx-4"></div>
          <div className="flex flex-col items-center gap-xs">
            <div className="w-10 h-10 rounded-full border-2 border-outline text-outline flex items-center justify-center font-bold">4</div>
            <span className="font-label-md text-outline">Confirm</span>
          </div>
        </motion.div>
      </div>

      {/* Guide Canvas */}
      <div className="max-w-4xl mx-auto bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-sm">
        <div className="flex flex-col gap-xl">
          {/* Step 1: Check Eligibility */}
          <motion.section 
            className="relative step-line step-line-active flex gap-lg"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="flex-shrink-0 z-10">
              <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold shadow-md">1</div>
            </div>
            <div className="flex-grow">
              <h2 className="font-headline-sm text-headline-sm text-primary mb-xs">Check Eligibility</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-md">Before you start, ensure you meet these core requirements to participate in federal elections.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <div className="p-md bg-surface-container-low rounded-lg border border-outline-variant flex items-start gap-md group hover:border-primary transition-colors cursor-help">
                  <span className="material-symbols-outlined text-on-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>flag</span>
                  <div>
                    <h3 className="font-label-lg text-primary">U.S. Citizenship</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Must be a citizen by birth or naturalization.</p>
                  </div>
                </div>
                <div className="p-md bg-surface-container-low rounded-lg border border-outline-variant flex items-start gap-md group hover:border-primary transition-colors cursor-help">
                  <span className="material-symbols-outlined text-on-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>cake</span>
                  <div>
                    <h3 className="font-label-lg text-primary">Age Requirement</h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Must be at least 18 years old on Election Day.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Step 2: Gather Documents */}
          <motion.section 
            className="relative step-line flex gap-lg opacity-80 hover:opacity-100 transition-opacity"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex-shrink-0 z-10">
              <div className="w-10 h-10 rounded-full bg-surface-container-highest border border-outline-variant text-on-surface-variant flex items-center justify-center font-bold">2</div>
            </div>
            <div className="flex-grow">
              <h2 className="font-headline-sm text-headline-sm text-primary mb-xs">Gather Documents</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-md">Have these items ready to make the registration process smooth and error-free.</p>
              <div className="bg-surface-container-low rounded-lg border border-outline-variant overflow-hidden">
                <ul className="divide-y divide-outline-variant">
                  <li className="p-md flex items-center justify-between">
                    <div className="flex items-center gap-md">
                      <span className="material-symbols-outlined text-on-primary-container">badge</span>
                      <span className="font-body-md">State-issued Driver's License or ID</span>
                    </div>
                    <span className="material-symbols-outlined text-on-surface-variant cursor-help" title="If you don't have this, you can use the last four digits of your SSN.">info</span>
                  </li>
                  <li className="p-md flex items-center justify-between">
                    <div className="flex items-center gap-md">
                      <span className="material-symbols-outlined text-on-primary-container">fingerprint</span>
                      <span className="font-body-md">Social Security Number</span>
                    </div>
                    <span className="material-symbols-outlined text-on-surface-variant cursor-help" title="Generally only the last four digits are required for registration.">info</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.section>

          {/* Step 3: Choose Your Method */}
          <motion.section 
            className="relative step-line flex gap-lg"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="flex-shrink-0 z-10">
              <div className="w-10 h-10 rounded-full bg-surface-container-highest border border-outline-variant text-on-surface-variant flex items-center justify-center font-bold">3</div>
            </div>
            <div className="flex-grow">
              <h2 className="font-headline-sm text-headline-sm text-primary mb-xs">Choose Your Method</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-md">Select the registration method that best fits your schedule and accessibility needs.</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
                <div className="p-md border border-outline-variant rounded-lg flex flex-col items-center text-center gap-sm hover:shadow-md hover:border-primary transition-all cursor-pointer bg-white">
                  <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center mb-xs">
                    <span className="material-symbols-outlined text-primary-container">devices</span>
                  </div>
                  <h3 className="font-label-lg">Online</h3>
                  <p className="text-body-sm text-on-surface-variant">Fastest method. Available in 42 states + DC.</p>
                </div>
                <div className="p-md border border-outline-variant rounded-lg flex flex-col items-center text-center gap-sm hover:shadow-md hover:border-primary transition-all cursor-pointer bg-white">
                  <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center mb-xs">
                    <span className="material-symbols-outlined text-primary-container">mail</span>
                  </div>
                  <h3 className="font-label-lg">By Mail</h3>
                  <p className="text-body-sm text-on-surface-variant">Print the National Mail Voter Registration Form.</p>
                </div>
                <div className="p-md border border-outline-variant rounded-lg flex flex-col items-center text-center gap-sm hover:shadow-md hover:border-primary transition-all cursor-pointer bg-white">
                  <div className="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center mb-xs">
                    <span className="material-symbols-outlined text-primary-container">location_on</span>
                  </div>
                  <h3 className="font-label-lg">In-Person</h3>
                  <p className="text-body-sm text-on-surface-variant">Visit your local election office or DMV.</p>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Step 4: Confirm Registration */}
          <motion.section 
            className="relative last-step flex gap-lg"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="flex-shrink-0 z-10">
              <div className="w-10 h-10 rounded-full bg-surface-container-highest border border-outline-variant text-on-surface-variant flex items-center justify-center font-bold">4</div>
            </div>
            <div className="flex-grow">
              <h2 className="font-headline-sm text-headline-sm text-primary mb-xs">Confirm Registration</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-md">Registration isn't complete until you receive your voter card or see your status updated online.</p>
              <div className="p-lg bg-tertiary-fixed text-primary rounded-lg border border-on-tertiary-container/20 flex flex-col items-center text-center gap-md">
                <span className="material-symbols-outlined text-on-tertiary-fixed-variant" style={{ fontVariationSettings: "'FILL' 1", fontSize: "40px" }}>verified</span>
                <div>
                  <h3 className="font-headline-sm mb-xs">Ready to begin?</h3>
                  <p className="font-body-md mb-lg">Start your official registration through our secure portal or your state's website.</p>
                  <a href="https://vote.gov" target="_blank" rel="noreferrer" className="bg-primary text-on-primary px-8 py-3 rounded-full font-label-lg shadow-lg hover:scale-105 transition-transform active:opacity-90 inline-block">Start Registration Now</a>
                </div>
              </div>
            </div>
          </motion.section>
        </div>
      </div>

      {/* Information Cards (Bento Grid Style) */}
      <div className="mt-xl grid grid-cols-1 md:grid-cols-4 gap-gutter">
        <motion.div 
          className="md:col-span-2 p-lg bg-primary-container text-on-primary-fixed rounded-xl flex flex-col justify-between overflow-hidden relative group"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="relative z-10">
            <h3 className="font-headline-sm mb-sm text-white">Need Help?</h3>
            <p className="font-body-md text-on-primary-container mb-md">Our institutional advisors are available 24/7 to answer complex questions regarding absentee ballots or out-of-state registration.</p>
            <a href="mailto:advisor@civicpath.org" className="flex items-center gap-xs font-label-lg text-white">
              Talk to an advisor
              <span className="material-symbols-outlined">arrow_forward</span>
            </a>
          </div>
          <div className="absolute -right-10 -bottom-10 opacity-10 transform rotate-12 group-hover:rotate-0 transition-transform">
            <span className="material-symbols-outlined" style={{ fontSize: "160px" }}>support_agent</span>
          </div>
        </motion.div>
        
        <motion.div 
          className="p-lg bg-surface-container-highest rounded-xl border border-outline-variant"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <span className="material-symbols-outlined text-primary mb-sm">event</span>
          <h3 className="font-label-lg mb-xs">Key Deadlines</h3>
          <p className="text-body-sm text-on-surface-variant">Check your state's specific registration cutoff dates.</p>
        </motion.div>
        
        <motion.div 
          className="p-lg bg-surface-container-highest rounded-xl border border-outline-variant"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <span className="material-symbols-outlined text-primary mb-sm">library_books</span>
          <h3 className="font-label-lg mb-xs">Resources</h3>
          <p className="text-body-sm text-on-surface-variant">Downloadable PDF guides and multi-language support.</p>
        </motion.div>
      </div>
    </main>
  );
};

export default RegistrationGuide;
