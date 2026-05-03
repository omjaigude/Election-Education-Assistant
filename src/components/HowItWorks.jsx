import React from 'react';
import { motion } from 'framer-motion';

const HowItWorks = () => {
  return (
    <main className="max-w-[1280px] mx-auto px-8 py-xl">
      {/* Hero Section */}
      <section className="mb-xl max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-headline-lg text-headline-lg mb-md text-primary">How Democracy Operates</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Understanding the mechanical foundations of our election system is the first step toward confident participation. Explore our clear guides on the processes that shape our government.
          </p>
        </motion.div>
      </section>

      {/* Bento Grid: Core Concepts */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter mb-xl">
        {/* The Electoral College */}
        <motion.div 
          className="md:col-span-8 bg-surface-container-lowest border border-outline-variant p-md rounded-xl hover:border-primary transition-colors group"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex flex-col h-full">
            <div className="flex items-center gap-sm mb-md">
              <span className="material-symbols-outlined text-primary text-3xl">account_balance</span>
              <h2 className="font-headline-md text-headline-md">The Electoral College</h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-md flex-grow">
              <div className="space-y-sm">
                <p className="font-body-md text-on-surface-variant">Instead of a direct popular vote, U.S. Presidents are elected by a group of "electors" chosen by each state.</p>
                <ul className="space-y-xs">
                  <li className="flex items-start gap-xs">
                    <span className="material-symbols-outlined text-on-primary-container mt-1">check_circle</span>
                    <span className="text-body-sm"><strong className="font-bold">538 Total Electors:</strong> Representing the House, Senate, and DC.</span>
                  </li>
                  <li className="flex items-start gap-xs">
                    <span className="material-symbols-outlined text-on-primary-container mt-1">check_circle</span>
                    <span className="text-body-sm"><strong className="font-bold">270 to Win:</strong> The magic number required to secure the Presidency.</span>
                  </li>
                  <li className="flex items-start gap-xs">
                    <span className="material-symbols-outlined text-on-primary-container mt-1">check_circle</span>
                    <span className="text-body-sm"><strong className="font-bold">State Allocations:</strong> Based on population size and census data.</span>
                  </li>
                </ul>
              </div>
              <div className="relative overflow-hidden rounded-lg min-h-[200px]">
                <img 
                  className="absolute inset-0 w-full h-full object-cover" 
                  alt="A sophisticated digital map of the United States" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9j8ufswSYMZNrN52fiqnOb0dfhI2i85ZtXryStLAbqLr8QA97opXcTyIVo1qH06YCGpmKTVTjrKY045J5Fao3asEFif5qFzOm3nWlkIQlGTspz6kPU1tpR2gx1sERoBp87yVpJheVtpIj5RDjRFxuCEx8CiYj9w_BGWvRBwZ4vc9bXqaeN3BUnfLflkOX4eqa7ZS3LnReGvaUzlONM53E1Cat89l3-AOPSftWO0sxhJ41Ho-r1l8KgIyfJf9LZuh3LwScZfmBzQ"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Your Voting Rights */}
        <motion.div 
          className="md:col-span-4 bg-primary-container text-on-primary p-md rounded-xl flex flex-col justify-between"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div>
            <span className="material-symbols-outlined text-on-primary text-4xl mb-sm">gavel</span>
            <h2 className="font-headline-sm text-headline-sm mb-sm text-white">Your Voting Rights</h2>
            <p className="font-body-sm text-on-primary-container mb-md">Protected by the Constitution and federal law, your right to vote is fundamental to democracy.</p>
          </div>
          <div className="space-y-sm">
            <div className="bg-white/10 p-sm rounded border border-white/20">
              <span className="font-label-md block mb-xs">FEDERAL PROTECTION</span>
              <p className="text-body-sm italic">"The right of citizens of the United States to vote shall not be denied or abridged."</p>
            </div>
            <a href="https://www.archives.gov/founding-docs/bill-of-rights-transcript" target="_blank" rel="noreferrer" className="w-full bg-white text-primary py-xs font-label-lg rounded hover:bg-surface-container-low transition-colors block text-center">
              View Bill of Rights
            </a>
          </div>
        </motion.div>
      </div>

      {/* How Votes are Counted: Step-by-Step Guide */}
      <section className="mb-xl">
        <motion.h2 
          className="font-headline-md text-headline-md mb-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          How Votes Are Counted
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter relative">
          {/* Decorative Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-4 left-4 right-4 h-0.5 bg-outline-variant -z-0"></div>

          {/* Step 1 */}
          <motion.div 
            className="relative z-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center gap-xs mb-sm">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">1</div>
              <div className="h-px bg-outline-variant flex-grow md:hidden"></div>
            </div>
            <h3 className="font-label-lg mb-xs">Verification</h3>
            <p className="font-body-sm text-on-surface-variant">Poll workers verify voter eligibility and secure the ballot containers.</p>
          </motion.div>

          {/* Step 2 */}
          <motion.div 
            className="relative z-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-xs mb-sm">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">2</div>
              <div className="h-px bg-outline-variant flex-grow md:hidden"></div>
            </div>
            <h3 className="font-label-lg mb-xs">Tabulation</h3>
            <p className="font-body-sm text-on-surface-variant">Ballots are scanned by high-speed machines or counted manually by bipartisan teams.</p>
          </motion.div>

          {/* Step 3 */}
          <motion.div 
            className="relative z-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-xs mb-sm">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">3</div>
              <div className="h-px bg-outline-variant flex-grow md:hidden"></div>
            </div>
            <h3 className="font-label-lg mb-xs">Canvassing</h3>
            <p className="font-body-sm text-on-surface-variant">Election officials aggregate results from all precincts to ensure mathematical accuracy.</p>
          </motion.div>

          {/* Step 4 */}
          <motion.div 
            className="relative z-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center gap-xs mb-sm">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">4</div>
            </div>
            <h3 className="font-label-lg mb-xs">Certification</h3>
            <p className="font-body-sm text-on-surface-variant">Final results are officially signed and certified by the Secretary of State or Board of Elections.</p>
          </motion.div>
        </div>
      </section>

      {/* Ballot Basics */}
      <section>
        <motion.h2 
          className="font-headline-md text-headline-md mb-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Ballot Basics
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {/* Standard Paper */}
          <motion.div 
            className="p-md border border-outline-variant bg-surface-container-lowest rounded-xl hover:shadow-sm transition-shadow"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <span className="material-symbols-outlined text-primary mb-sm">description</span>
            <h3 className="font-headline-sm mb-xs">Paper Ballots</h3>
            <p className="font-body-sm text-on-surface-variant mb-md">The gold standard for security. Voters fill in ovals or boxes manually, creating a tangible physical audit trail.</p>
            <div className="bg-surface-container p-sm rounded text-xs font-label-md text-on-secondary-container">
              USED BY: 70% OF PRECINCTS
            </div>
          </motion.div>

          {/* Mail-In */}
          <motion.div 
            className="p-md border border-outline-variant bg-surface-container-lowest rounded-xl hover:shadow-sm transition-shadow"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <span className="material-symbols-outlined text-primary mb-sm">mail</span>
            <h3 className="font-headline-sm mb-xs">Mail-In / Absentee</h3>
            <p className="font-body-sm text-on-surface-variant mb-md">Ballots delivered to your home. Signatures are matched against voter registration records for authentication.</p>
            <div className="bg-surface-container p-sm rounded text-xs font-label-md text-on-secondary-container">
              ENHANCED ACCESSIBILITY
            </div>
          </motion.div>

          {/* Digital */}
          <motion.div 
            className="p-md border border-outline-variant bg-surface-container-lowest rounded-xl hover:shadow-sm transition-shadow"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <span className="material-symbols-outlined text-primary mb-sm">touch_app</span>
            <h3 className="font-headline-sm mb-xs">DRE Systems</h3>
            <p className="font-body-sm text-on-surface-variant mb-md">Direct Recording Electronic systems with touchscreens. Most modern units now include a paper backup.</p>
            <div className="bg-surface-container p-sm rounded text-xs font-label-md text-on-secondary-container">
              IMMEDIATE TABULATION
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default HowItWorks;
