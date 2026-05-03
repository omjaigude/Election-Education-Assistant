import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ElectionTimeline = () => {
  return (
    <main className="flex-grow max-w-[1280px] mx-auto w-full px-8 py-xl">
      {/* Hero Section */}
      <section className="mb-xl text-center max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-headline-lg text-headline-lg text-primary mb-sm">Election Road Map</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">Stay informed on the critical milestones of the 2024 Election Process. Follow your path from registration to inauguration with clarity and institutional trust.</p>
        </motion.div>
      </section>

      {/* Timeline Container */}
      <div className="relative max-w-4xl mx-auto py-lg">
        {/* Step 1: Registration (Completed) */}
        <motion.div 
          className="flex gap-md mb-lg relative group"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white z-10">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            </div>
            <div className="w-0.5 flex-grow bg-primary mt-base min-h-[100px]"></div>
          </div>
          <div className="pb-lg flex-grow">
            <div className="bg-white border border-outline-variant p-md rounded-xl shadow-sm group-hover:border-primary transition-colors duration-300">
              <div className="flex justify-between items-start mb-xs">
                <span className="font-label-md text-on-tertiary-container bg-tertiary-fixed-dim px-xs py-1 rounded">COMPLETED</span>
                <span className="font-label-md text-outline">August 15, 2024</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-xs">Registration Deadlines</h3>
              <p className="font-body-md text-on-surface-variant mb-sm">The final window to register as a voter in your state. Ensuring your documentation is processed before the primary cycle begins.</p>
              <div className="flex items-center text-on-primary-container gap-xs font-label-lg">
                <span className="material-symbols-outlined text-sm">verified_user</span>
                <span>Your status: Registered</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Step 2: Primaries (Active/Current) */}
        <motion.div 
          className="flex gap-md mb-lg relative group"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full border-2 border-primary bg-white flex items-center justify-center text-primary z-10 ring-4 ring-primary-fixed">
              <span className="material-symbols-outlined">how_to_vote</span>
            </div>
            <div className="w-0.5 flex-grow bg-outline-variant mt-base min-h-[100px]"></div>
          </div>
          <div className="pb-lg flex-grow">
            <div className="bg-white border-2 border-primary p-md rounded-xl shadow-md">
              <div className="flex justify-between items-start mb-xs">
                <span className="font-label-md text-on-primary-fixed bg-secondary-fixed px-xs py-1 rounded">CURRENT PHASE</span>
                <span className="font-label-md text-primary font-bold">September 12, 2024</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-xs">Primary Elections</h3>
              <p className="font-body-md text-on-surface-variant mb-sm">Voters select their preferred party candidates who will advance to the general election ballot. Local and state representatives are also contested.</p>
              <a href="https://www.vote.org/polling-place-locator/" target="_blank" rel="noreferrer" className="flex items-center gap-xs font-label-lg text-primary border border-primary px-sm py-xs rounded hover:bg-primary hover:text-on-primary transition-colors inline-flex">
                <span className="material-symbols-outlined text-sm">location_on</span>
                <span>Find Polling Place</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Step 3: General Election (Future) */}
        <motion.div 
          className="flex gap-md mb-lg relative group"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-outline z-10 border border-outline-variant">
              <span className="material-symbols-outlined">event_upcoming</span>
            </div>
            <div className="w-0.5 flex-grow bg-outline-variant mt-base min-h-[100px]"></div>
          </div>
          <div className="pb-lg flex-grow">
            <div className="bg-surface-container-low border border-outline-variant border-dashed p-md rounded-xl opacity-80 group-hover:opacity-100 transition-opacity">
              <div className="flex justify-between items-start mb-xs">
                <span className="font-label-md text-on-secondary-container bg-surface-variant px-xs py-1 rounded">UPCOMING</span>
                <span className="font-label-md text-outline">November 5, 2024</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-xs">General Election Day</h3>
              <p className="font-body-md text-on-surface-variant">The decisive nationwide vote. Citizens cast their ballots for the Presidency, Congressional seats, and local ballot initiatives.</p>
            </div>
          </div>
        </motion.div>

        {/* Step 4: Inauguration (Future) */}
        <motion.div 
          className="flex gap-md relative group"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-outline z-10 border border-outline-variant">
              <span className="material-symbols-outlined">account_balance</span>
            </div>
          </div>
          <div className="flex-grow">
            <div className="bg-surface-container-low border border-outline-variant border-dashed p-md rounded-xl opacity-60 group-hover:opacity-100 transition-opacity">
              <div className="flex justify-between items-start mb-xs">
                <span className="font-label-md text-on-secondary-container bg-surface-variant px-xs py-1 rounded">CEREMONIAL</span>
                <span className="font-label-md text-outline">January 20, 2025</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-xs">Inauguration</h3>
              <p className="font-body-md text-on-surface-variant">The official swearing-in ceremony where the elected leadership assumes their constitutional duties for the new term.</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Call to Action Card */}
      <section className="mt-xl grid md:grid-cols-2 gap-gutter">
        <motion.div 
          className="bg-primary text-on-primary p-lg rounded-xl flex flex-col justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-headline-sm text-headline-sm mb-sm">Are you prepared to vote?</h2>
          <p className="font-body-md mb-md opacity-90">Verify your registration status, find your polling station, and explore your local ballot before you head to the polls.</p>
          <div className="flex gap-sm">
            <a href="https://www.vote.org/absentee-ballot/" target="_blank" rel="noreferrer" className="bg-on-tertiary-container text-white px-md py-sm rounded-lg font-label-lg hover:bg-opacity-90 transition-all text-center">Get Your Ballot</a>
            <Link to="/resources" className="bg-white/10 backdrop-blur-sm border border-white/20 px-md py-sm rounded-lg font-label-lg hover:bg-white/20 transition-all text-center">Learn More</Link>
          </div>
        </motion.div>
        
        <motion.div 
          className="relative h-[300px] rounded-xl overflow-hidden shadow-xl border border-outline-variant"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <img 
            className="w-full h-full object-cover" 
            alt="A clean, minimalist high-angle shot of an official voting booth in a brightly lit community hall." 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOSNWNcuBwJRgsOpUiVW98h-i8xAYyGqn0jr5OYKBWZ-CzX-bG2ltyUCBv7MlsVVPCRhrhl8tWgjGiyUZZpKb7KhulgVQ-ct8EmHA_1NNUnACpO6eRjpbIF2nnlsN9RSUKITHo5JK8UUd_dUFVADm4SItfRcMslQ84SYv9D-1XotOm5jVi8hTBpH0HH7_eKL42NhOK_EAcZ0qivAgPOhnMrj43zPRnoTwRL7uol-jcUAnqR94Hnn_ZOkkT_kzxHOIxwRQxs6eNUA"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-md text-white">
            <p className="font-label-md">RESOURCE HIGHLIGHT</p>
            <h4 className="font-headline-sm">A Citizen's Guide to Balloting</h4>
          </div>
        </motion.div>
      </section>
    </main>
  );
};

export default ElectionTimeline;
