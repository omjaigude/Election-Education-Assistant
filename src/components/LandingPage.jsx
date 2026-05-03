import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-surface-container-lowest py-xl md:py-24">
        <div className="max-w-[1280px] mx-auto px-margin grid md:grid-cols-2 items-center gap-lg">
          <motion.div 
            className="z-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-headline-lg text-headline-lg text-primary mb-sm lg:text-[56px] lg:leading-tight">
              Your Guide to the <br /> Election Process
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg mb-lg">
              Navigating democracy shouldn't be complicated. CivicPath provides institutional trust and modern accessibility to help every citizen participate with confidence.
            </p>
            <div className="flex flex-wrap gap-md">
              <Link to="/how-it-works" className="bg-primary text-on-primary px-8 py-3 rounded-xl font-label-lg text-lg shadow-sm hover:shadow-md transition-all">
                Get Started
              </Link>
              <Link to="/timeline" className="border border-outline text-on-surface px-8 py-3 rounded-xl font-label-lg text-lg hover:bg-surface-container transition-all">
                Explore Timeline
              </Link>
            </div>
          </motion.div>
          <motion.div 
            className="relative hidden md:block"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="aspect-square bg-surface-container-high rounded-full overflow-hidden border-8 border-white shadow-xl relative">
              <img 
                alt="Institutional civic architecture" 
                className="w-full h-full object-cover grayscale opacity-90" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXDtjOGmvgXU5iqmNQxhNenNe_OuGcFYXJTy_dq0eQHvlXD90ntzuR0Ceu5hpQjfiKCpwBg3SCaYLW1-kyrG0uI3ngVnE_UZlZAGzKlGLTXMlw51qlS65tJNuR8T30WoKrCs6W1mYtp7-xp9XOgi_yAfHkEFukb_HR9-JfNOV5rUI6cBDjiMYREcM14upmE21Y74GusYr6H9cZk_dIQUd4cdK3eRXAQJ1bEdstCkBF3cK__SqFZghGjX8k-p-1p2uTGqDvBVUl2w"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
            </div>
            {/* Decorative Element */}
            <motion.div 
              className="absolute -bottom-6 -left-6 bg-tertiary-container text-on-tertiary-container p-6 rounded-xl border-l-4 border-on-tertiary-container shadow-lg max-w-[200px]"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <span className="material-symbols-outlined block mb-2">verified_user</span>
              <p className="font-label-md text-label-md">Verified non-partisan educational resources.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Why it Matters - Bento Grid */}
      <section className="py-xl bg-surface px-margin">
        <div className="max-w-[1280px] mx-auto">
          <motion.div 
            className="mb-lg text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2 className="font-headline-md text-headline-md text-primary">Why Your Participation Matters</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-xs">Empowering the electorate through clarity and access.</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            {/* Feature 1 */}
            <motion.div 
              className="md:col-span-8 bg-white border border-slate-200 p-lg rounded-xl hover:border-primary transition-colors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex flex-col h-full justify-between">
                <div>
                  <span className="material-symbols-outlined text-4xl mb-sm text-primary">account_balance</span>
                  <h3 className="font-headline-sm text-headline-sm mb-sm text-primary">Structural Integrity</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
                    Our platform is built on the pillars of institutional trust. We break down the complex machinery of elections into digestible, step-by-step guides that ensure you never feel lost in the process.
                  </p>
                </div>
                <div className="mt-lg pt-lg border-t border-slate-100 flex items-center justify-between">
                  <span className="text-label-md text-on-secondary-container">Learn about legislative impacts</span>
                  <span className="material-symbols-outlined">arrow_forward</span>
                </div>
              </div>
            </motion.div>

            {/* Feature 2 */}
            <motion.div 
              className="md:col-span-4 bg-secondary-container text-on-secondary-fixed-variant p-lg rounded-xl relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <span className="material-symbols-outlined text-4xl mb-sm">universal_currency_alt</span>
              <h3 className="font-headline-sm text-headline-sm mb-sm">Universal Access</h3>
              <p className="font-body-sm text-body-sm">
                Designed for everyone—from first-time voters to seasoned citizens. Our UI prioritizes legibility and cultural neutrality.
              </p>
              <div className="absolute -right-8 -bottom-8 opacity-10">
                <span className="material-symbols-outlined text-[120px]">public</span>
              </div>
            </motion.div>

            {/* Feature 3 */}
            <motion.div 
              className="md:col-span-4 bg-surface-container-highest p-lg rounded-xl flex flex-col justify-between hover:bg-surface-container-high transition-colors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div>
                <span className="material-symbols-outlined text-4xl mb-sm text-primary">history_edu</span>
                <h3 className="font-headline-sm text-headline-sm mb-sm">Civic Education</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Deep dives into the history and mechanics of the voting rights act.
                </p>
              </div>
              <Link className="mt-md text-primary font-label-lg flex items-center gap-1" to="/how-it-works">
                Read more <span className="material-symbols-outlined text-sm">open_in_new</span>
              </Link>
            </motion.div>

            {/* Feature 4 */}
            <motion.div 
              className="md:col-span-8 bg-white border border-slate-200 p-lg rounded-xl flex flex-col md:flex-row gap-lg items-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex-1">
                <span className="material-symbols-outlined text-4xl mb-sm text-on-tertiary-container">notifications_active</span>
                <h3 className="font-headline-sm text-headline-sm mb-sm text-primary">Stay Informed</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Real-time updates on registration deadlines and polling place changes in your specific district.
                </p>
              </div>
              <div className="w-full md:w-48 h-32 rounded-lg bg-surface-container overflow-hidden">
                <img 
                  alt="Calendar notifications" 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkRza1JYzHWXNmsAblcWKR1r0iObs3R_mgmWvIIARGhTVr7Alt_osMXpIPWiitiBmwFK3cw4WVfj2UPt9JOcr9NPywjBycNvc9ik1E1zjAoP-D73cruR6qCjqm7je9hwg0cWdCerCmolQwIrNgYym9JsNx7JzhDCyfJJwDCEsSH3DRrvK2_iRpWfIckb8M2o_hEul4RN5dsr8U_rNcriNapHbH6ckPAgSCc6rfA3ZfOAxuC6JBdJC283nSOWsWF1q55vIzinpAew"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Election Timeline - Progress Tracker UI */}
      <section className="py-xl bg-surface-container-lowest px-margin">
        <div className="max-w-[800px] mx-auto">
          <motion.div 
            className="text-center mb-xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-headline-md text-headline-md text-primary">Election Timeline 2024</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-xs">Follow these critical steps to ensure your voice is heard.</p>
          </motion.div>
          
          <div className="relative pl-sm">
            {/* Connecting Line */}
            <div className="absolute left-[31px] top-0 bottom-0 w-[2px] bg-slate-200"></div>
            
            {/* Timeline Steps */}
            <div className="space-y-xl relative">
              {/* Step 1 */}
              <motion.div 
                className="flex gap-lg"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-lg">1</div>
                </div>
                <div className="flex-1 pb-4">
                  <h4 className="font-headline-sm text-headline-sm text-primary mb-xs">Registration Period</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-sm">
                    Check your status and register. Most states require registration 30 days before the election.
                  </p>
                  <span className="inline-block px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed-variant text-label-md rounded-full">Current Phase</span>
                </div>
              </motion.div>

              {/* Step 2 */}
              <motion.div 
                className="flex gap-lg opacity-60"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-full bg-slate-300 text-slate-600 flex items-center justify-center font-bold text-lg">2</div>
                </div>
                <div className="flex-1 pb-4">
                  <h4 className="font-headline-sm text-headline-sm text-primary mb-xs">Ballot Request</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Request your mail-in or absentee ballot if you plan to vote before election day.
                  </p>
                </div>
              </motion.div>

              {/* Step 3 */}
              <motion.div 
                className="flex gap-lg opacity-60"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-full bg-slate-300 text-slate-600 flex items-center justify-center font-bold text-lg">3</div>
                </div>
                <div className="flex-1 pb-4">
                  <h4 className="font-headline-sm text-headline-sm text-primary mb-xs">Early Voting</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Many polling locations open weeks before the general election. Avoid the lines and vote early.
                  </p>
                </div>
              </motion.div>

              {/* Step 4 */}
              <motion.div 
                className="flex gap-lg opacity-60"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-full bg-slate-300 text-slate-600 flex items-center justify-center font-bold text-lg">4</div>
                </div>
                <div className="flex-1">
                  <h4 className="font-headline-sm text-headline-sm text-primary mb-xs">General Election Day</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Tuesday, November 5th. Polls are typically open from 7:00 AM to 8:00 PM.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-xl px-margin">
        <div className="max-w-[1280px] mx-auto">
          <motion.div 
            className="bg-primary-container text-white p-xl rounded-xl relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative z-10 md:flex items-center justify-between gap-xl">
              <div className="max-w-2xl">
                <h2 className="font-headline-lg text-headline-lg mb-sm">Ready to fulfill your civic duty?</h2>
                <p className="font-body-lg text-body-lg text-on-primary-container mb-lg">
                  Join thousands of citizens who have used CivicPath to navigate their registration and preparation for the upcoming election.
                </p>
                <Link to="/registration" className="bg-on-tertiary-container text-white px-8 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity inline-block">
                  Register to Vote Now
                </Link>
              </div>
              <div className="hidden lg:block">
                <span className="material-symbols-outlined text-[200px] text-white/5" style={{ fontVariationSettings: "'FILL' 1" }}>how_to_vote</span>
              </div>
            </div>
            {/* Decorative patterns */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full -ml-24 -mb-24"></div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default LandingPage;
