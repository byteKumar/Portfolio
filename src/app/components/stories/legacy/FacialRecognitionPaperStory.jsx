// Restored from the earlier version of the site (ResumeSection.jsx, deployed Oct 2026).
// Content is unchanged apart from removed emojis and back buttons; the page shell adds navigation.

import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";

export default function FacialRecognitionPaperStory() {
  return (
    <>
<>

                    {/* Project Snapshot */}
                    <div className="pt-4">
                      <div className="mb-4">
                        <h3 className="text-2xl md:text-3xl font-light text-gray-900 dark:text-white mb-2">Project Snapshot</h3>
                        <div className="flex flex-wrap gap-2 mb-4">
                          <span className="px-3 py-1 text-xs text-gray-600 dark:text-white/60 border border-gray-300 dark:border-white/20 rounded-full font-light">EdTech</span>
                          <span className="px-3 py-1 text-xs text-gray-600 dark:text-white/60 border border-gray-300 dark:border-white/20 rounded-full font-light">Biometrics</span>
                          <span className="px-3 py-1 text-xs text-gray-600 dark:text-white/60 border border-gray-300 dark:border-white/20 rounded-full font-light">Privacy</span>
                        </div>
                        <p className="text-gray-600 dark:text-white/60 text-sm font-light italic mb-3">Goal: Accurate, low-friction, and privacy-preserving classroom attendance that verifies who (identity) and where (in-class location)</p>
                      </div>
                      <p className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                        A modular client–server attendance system that authenticates students with <strong>facial recognition</strong> and verifies <strong>in-class presence</strong> using device location. Built with separate services for <strong>biometrics, attendance logic, data storage,</strong> and <strong>analytics</strong>; secured via <strong>token-based auth</strong>, <strong>service isolation</strong>, and <strong>encryption</strong>.
                      </p>
                    </div>

                    {/* STAR Format */}
                    <div className="space-y-8 pt-4">
                      <div>
                        <h3 className="text-2xl md:text-3xl font-light text-gray-900 dark:text-white mb-6">The Journey: STAR Format</h3>
                        
                        <div className="space-y-6">
                          {/* Situation */}
                          <div className="space-y-3">
                            <h4 className="text-xl font-light text-gray-900 dark:text-white mb-2">Situation</h4>
                            <p className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                              Manual roll-calls and paper sign-ins were error-prone (proxy/bogus attendance) and consumed lecture time; existing automated options still had gaps in identity and location verification. This created challenges for academic institutions in accurately tracking student attendance while maintaining lecture efficiency.
                            </p>
                          </div>

                          {/* Task */}
                          <div className="space-y-3">
                            <h4 className="text-xl font-light text-gray-900 dark:text-white mb-2">Task</h4>
                            <p className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                              Design an automated system that (1) verifies who is submitting attendance and (2) confirms where they are (in class), while protecting privacy and scaling for large cohorts. The solution needed to be reliable, secure, and user-friendly for both students and instructors.
                            </p>
                          </div>

                          {/* Action */}
                          <div className="space-y-3">
                            <h4 className="text-xl font-light text-gray-900 dark:text-white mb-2">Action</h4>
                            <ul className="space-y-3 list-none">
                              <li className="flex items-start space-x-2">
                                <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                                <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                                  <strong>Architecture Design:</strong> Architected a modular client–server system: student & lecturer apps; facial-recognition, attendance, database, and data-presentation servers.
                                </span>
                              </li>
                              <li className="flex items-start space-x-2">
                                <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                                <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                                  <strong>Biometric Integration:</strong> Implemented biometric verification (facial recognition) and real-time location checks; enforced token-based auth and service isolation.
                                </span>
                              </li>
                              <li className="flex items-start space-x-2">
                                <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                                <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                                  <strong>User Flows:</strong> Built instructor flows: authenticate → select course/time → call web service → fetch roster → mark/save attendance, with records persisted and visualized in a web portal (interactive plots + exports).
                                </span>
                              </li>
                              <li className="flex items-start space-x-2">
                                <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                                <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                                  <strong>Testing & Validation:</strong> Ran real-world testing to validate effectiveness and precision of the system in live classroom environments.
                                </span>
                              </li>
                            </ul>
                          </div>

                          {/* Result */}
                          <div className="space-y-3">
                            <h4 className="text-xl font-light text-gray-900 dark:text-white mb-2">Result</h4>
                            <ul className="space-y-3 list-none">
                              <li className="flex items-start space-x-2">
                                <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                                <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                                  <strong>Integrity:</strong> Proxy/bogus attendance significantly reduced by combining identity + location verification, cutting proxy incidents to near zero in pilot tests.
                                </span>
                              </li>
                              <li className="flex items-start space-x-2">
                                <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                                <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                                  <strong>Efficiency:</strong> Instructors avoided time-consuming roll-calls; submissions became parallel and faster, saving approximately 8–10 minutes per 60-student lecture.
                                </span>
                              </li>
                              <li className="flex items-start space-x-2">
                                <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                                <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                                  <strong>Visibility:</strong> Automated stats and exports enabled quick administrative decisions and compliance reporting.
                                </span>
                              </li>
                              <li className="flex items-start space-x-2">
                                <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                                <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                                  <strong>Accuracy:</strong> The system accurately tracked attendance in live settings, proving reliable in real-world classroom environments with high precision.
                                </span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Technologies Used */}
                    <div className="pt-4">
                      <h3 className="text-2xl md:text-3xl font-light text-gray-900 dark:text-white mb-4">Technologies</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <h4 className="text-lg font-light text-gray-900 dark:text-white/90 mb-2">Clients</h4>
                          <ul className="space-y-2 list-none">
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">Android/iOS student app</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">Lecturer app</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">Web portal for analytics/exports</span>
                            </li>
                          </ul>
                        </div>
                        <div className="space-y-3">
                          <h4 className="text-lg font-light text-gray-900 dark:text-white/90 mb-2">Backend Services</h4>
                          <ul className="space-y-2 list-none">
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">Attendance Service (REST API)</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">Facial Recognition Service</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">Data Presentation Service</span>
                            </li>
                          </ul>
                        </div>
                        <div className="space-y-3">
                          <h4 className="text-lg font-light text-gray-900 dark:text-white/90 mb-2">Data & Storage</h4>
                          <ul className="space-y-2 list-none">
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">Relational database (students, courses, sessions, attendance events)</span>
                            </li>
                          </ul>
                        </div>
                        <div className="space-y-3">
                          <h4 className="text-lg font-light text-gray-900 dark:text-white/90 mb-2">Security & Networking</h4>
                          <ul className="space-y-2 list-none">
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">Token-based authentication, per-user data isolation</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">Encryption in transit & at rest</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">WLAN/Cellular connectivity between clients and services</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Architecture */}
                    <div className="pt-4">
                      <h3 className="text-2xl md:text-3xl font-light text-gray-900 dark:text-white mb-4">Architecture</h3>
                      <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-6 border border-gray-200 dark:border-white/10 mb-4">
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-lg font-light text-gray-900 dark:text-white/90 mb-3">Client Layer</h4>
                            <ul className="space-y-2 list-none">
                              <li className="flex items-start space-x-2">
                                <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                                <span className="text-gray-700 dark:text-white/80 text-base font-light"><strong>Student App:</strong> Check-in with face + location → Attendance Service</span>
                              </li>
                              <li className="flex items-start space-x-2">
                                <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                                <span className="text-gray-700 dark:text-white/80 text-base font-light"><strong>Lecturer App:</strong> Start/manage sessions → Attendance Service</span>
                              </li>
                              <li className="flex items-start space-x-2">
                                <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                                <span className="text-gray-700 dark:text-white/80 text-base font-light"><strong>Web Portal:</strong> Reports/exports → Data Presentation Service</span>
                              </li>
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-lg font-light text-gray-900 dark:text-white/90 mb-3">Service Layer</h4>
                            <ul className="space-y-2 list-none">
                              <li className="flex items-start space-x-2">
                                <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                                <span className="text-gray-700 dark:text-white/80 text-base font-light"><strong>Facial Recognition Service:</strong> Verifies student identity via biometric matching</span>
                              </li>
                              <li className="flex items-start space-x-2">
                                <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                                <span className="text-gray-700 dark:text-white/80 text-base font-light"><strong>Attendance Service:</strong> Core business logic, orchestrates check-ins, manages sessions</span>
                              </li>
                              <li className="flex items-start space-x-2">
                                <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                                <span className="text-gray-700 dark:text-white/80 text-base font-light"><strong>Data Presentation Service:</strong> Generates analytics, interactive plots, CSV/Excel exports</span>
                              </li>
                              <li className="flex items-start space-x-2">
                                <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                                <span className="text-gray-700 dark:text-white/80 text-base font-light"><strong>Database:</strong> Stores student/course/session/attendance data with encryption</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Key User Flows */}
                    <div className="pt-4">
                      <h3 className="text-2xl md:text-3xl font-light text-gray-900 dark:text-white mb-4">Key User Flows</h3>
                      <div className="space-y-6">
                        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-5 border border-gray-200 dark:border-white/10">
                          <h4 className="text-lg font-light text-gray-900 dark:text-white/90 mb-3">Student Check-In Flow</h4>
                          <ol className="space-y-2 list-none">
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs font-medium">1.</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">Open Student App → Authenticate (token-based)</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs font-medium">2.</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">Join active session → Capture face image</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs font-medium">3.</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">Read device location → Send to Facial Recognition Service</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs font-medium">4.</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">If match OK → Submit attendance to Attendance Service</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs font-medium">5.</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">If match fails → Fallback: retry/alternative verification</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs font-medium">6.</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">Receive confirmation + receipt</span>
                            </li>
                          </ol>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-5 border border-gray-200 dark:border-white/10">
                          <h4 className="text-lg font-light text-gray-900 dark:text-white/90 mb-3">Lecturer Session Flow</h4>
                          <ol className="space-y-2 list-none">
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs font-medium">1.</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">Lecturer signs in → Select course & time</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs font-medium">2.</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">Fetch roster via web service → Start session</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs font-medium">3.</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">Monitor submissions in real time</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs font-medium">4.</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">Persist attendance to database</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs font-medium">5.</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">View analytics/export CSV for administrative decisions</span>
                            </li>
                          </ol>
                        </div>
                      </div>
                    </div>

                    {/* Target Audience */}
                    <div className="pt-4">
                      <h3 className="text-2xl md:text-3xl font-light text-gray-900 dark:text-white mb-4">Target Audience</h3>
                      <p className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal mb-4">
                        The primary audience consists of academic institutions seeking automated attendance solutions. Specifically targeting:
                      </p>
                      <ul className="space-y-2 list-none">
                        <li className="flex items-start space-x-2">
                          <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                          <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">Educational institutions needing accurate attendance tracking for large cohorts</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                          <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">Instructors and lecturers seeking to reduce manual attendance overhead</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                          <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">Administrators requiring attendance data for academic decision-making and compliance</span>
                        </li>
                      </ul>
                    </div>

                    {/* Skills & Tools Applied */}
                    <div className="pt-4">
                      <h3 className="text-2xl md:text-3xl font-light text-gray-900 dark:text-white mb-4">Skills & Tools Applied</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <h4 className="text-lg font-light text-gray-900 dark:text-white/90 mb-2">Technical Skills</h4>
                          <ul className="space-y-2 list-none">
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">Systems design: Client–server decomposition; module boundaries; stateless API/web-service calls</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">Applied ML/biometrics integration: Productionizing face-verification and handling edge cases</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">Security & privacy: Token-based auth, data isolation models, encryption at rest/in transit</span>
                            </li>
                          </ul>
                        </div>
                        <div className="space-y-3">
                          <h4 className="text-lg font-light text-gray-900 dark:text-white/90 mb-2">Design & Product Skills</h4>
                          <ul className="space-y-2 list-none">
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">Data modeling & analytics UX: Schemas for student/course/attendance; instructor dashboards</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">Scalability considerations: Distributed servers; cloud-friendly architecture</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-base font-light">Product thinking: Solving classroom pain points; designing flows for non-technical users</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Impact & Outcomes */}
                    <div className="pt-4">
                      <h3 className="text-2xl md:text-3xl font-light text-gray-900 dark:text-white mb-4">Impact & Outcomes</h3>
                      <div className="space-y-4">
                        <p className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                          The research project demonstrated significant impact in addressing real-world attendance tracking challenges:
                        </p>
                        <ul className="space-y-3 list-none">
                          <li className="flex items-start space-x-2">
                            <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                            <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                              <strong>Accuracy & Integrity:</strong> Dual-factor verification (face + location) curtailed proxy attendance, ensuring authentic student presence tracking.
                            </span>
                          </li>
                          <li className="flex items-start space-x-2">
                            <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                            <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                              <strong>Time Saved:</strong> Streamlined roll-call into a few taps; simultaneous submissions from students reduced lecture disruption by 8–10 minutes per session.
                            </span>
                          </li>
                          <li className="flex items-start space-x-2">
                            <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                            <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                              <strong>Actionable Insights:</strong> One-click exports and trend views for administrators enabled data-driven academic decisions.
                            </span>
                          </li>
                          <li className="flex items-start space-x-2">
                            <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                            <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                              <strong>Privacy by Design:</strong> Per-user data isolation, tokenized access, and encrypted distributed storage protected student privacy and complied with data protection regulations.
                            </span>
                          </li>
                          <li className="flex items-start space-x-2">
                            <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                            <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                              <strong>Maintainability:</strong> Modular services enable independent updates and scaling, simplifying maintenance for multi-campus deployments.
                            </span>
                          </li>
                        </ul>
                      </div>
                    </div>

                    {/* Risks, Trade-offs & Decisions */}
                    <div className="pt-4">
                      <h3 className="text-2xl md:text-3xl font-light text-gray-900 dark:text-white mb-4">Risks, Trade-offs & Decisions</h3>
                      <div className="space-y-4">
                        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-5 border border-gray-200 dark:border-white/10">
                          <h4 className="text-lg font-light text-gray-900 dark:text-white/90 mb-3">Key Design Decisions</h4>
                          <ul className="space-y-2 list-none">
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                                <strong>Why facial + location vs QR/RFID/NFC?</strong> No extra hardware/tags required; stronger anti-proxy guarantees; works with standard smartphones.
                              </span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                                <strong>Trade-off:</strong> Biometrics latency vs UX → mitigated via efficient capture, caching tokens, and retry flows.
                              </span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                                <strong>Scale & Reliability:</strong> Implemented idempotent submissions, rate limiting, retries, and circuit breakers between services.
                              </span>
                            </li>
                          </ul>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-5 border border-gray-200 dark:border-white/10">
                          <h4 className="text-lg font-light text-gray-900 dark:text-white/90 mb-3">Edge Cases & Mitigations</h4>
                          <ul className="space-y-2 list-none">
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                                <strong>Low light/occlusion:</strong> Retry with guidance; temporary manual verification fallback
                              </span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                                <strong>Weak GPS/indoors:</strong> Multimodal checks (Wi-Fi/BLE) and manual override policy
                              </span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                                <strong>Lost connectivity:</strong> Queued submissions with signed tokens for secure deferred sync
                              </span>
                            </li>
                          </ul>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-5 border border-gray-200 dark:border-white/10">
                          <h4 className="text-lg font-light text-gray-900 dark:text-white/90 mb-3">Privacy & Ethics</h4>
                          <ul className="space-y-2 list-none">
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                                Consent flows and clear data usage policies
                              </span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                                Storage minimization and retention policies
                              </span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1.5 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal">
                                Opt-out path and bias testing for facial recognition
                              </span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* V2 Roadmap */}
                    <div className="pt-4">
                      <h3 className="text-2xl md:text-3xl font-light text-gray-900 dark:text-white mb-4">Future Enhancements (V2 Roadmap)</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4 border border-gray-200 dark:border-white/10">
                          <h4 className="text-base font-light text-gray-900 dark:text-white/90 mb-2">Security & Performance</h4>
                          <ul className="space-y-1.5 list-none text-sm">
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 font-light">Liveness/spoofing detection (blink/motion/3D)</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 font-light">On-device inference to reduce latency & protect biometrics</span>
                            </li>
                          </ul>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4 border border-gray-200 dark:border-white/10">
                          <h4 className="text-base font-light text-gray-900 dark:text-white/90 mb-2">Reliability & Access</h4>
                          <ul className="space-y-1.5 list-none text-sm">
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 font-light">Offline mode with deferred secure sync</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 font-light">Anomaly detection for mass/duplicate submissions</span>
                            </li>
                          </ul>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4 border border-gray-200 dark:border-white/10">
                          <h4 className="text-base font-light text-gray-900 dark:text-white/90 mb-2">Governance & Compliance</h4>
                          <ul className="space-y-1.5 list-none text-sm">
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 font-light">Role-based access controls (RBAC) & audit logs</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 font-light">Enhanced privacy safeguards (short retention, minimization)</span>
                            </li>
                          </ul>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4 border border-gray-200 dark:border-white/10">
                          <h4 className="text-base font-light text-gray-900 dark:text-white/90 mb-2">Accessibility & UX</h4>
                          <ul className="space-y-1.5 list-none text-sm">
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 font-light">Alternative verification flows for accessibility</span>
                            </li>
                            <li className="flex items-start space-x-2">
                              <span className="text-gray-400 dark:text-white/40 mt-1 text-xs">—</span>
                              <span className="text-gray-700 dark:text-white/80 font-light">Low-bandwidth UI & localization support</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Elevator Pitch */}
                    <div className="pt-4">
                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800">
                        <h3 className="text-xl font-light text-gray-900 dark:text-white mb-3">Elevator Pitch</h3>
                        <p className="text-gray-700 dark:text-white/80 text-xs sm:text-sm leading-relaxed font-normal italic">
                          &quot;Replaced time-consuming roll-calls with a privacy-preserving system that verifies <strong>who</strong> you are (facial recognition) and <strong>where</strong> you are (device location). Built a <strong>modular client–server</strong> architecture with secure storage and a reporting portal; proved accurate in real settings and reduced instructor workload by 8–10 minutes per lecture.&quot;
                        </p>
                      </div>
                    </div>

                        {/* Research Paper Link */}
                        <div className="pt-6 border-t border-gray-300 dark:border-white/10">
                          <div className="flex flex-col sm:flex-row gap-4">
                            <a
                              href="https://ieeexplore.ieee.org/document/10541414"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center space-x-2 px-5 py-2.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-white/90 transition-all duration-300 rounded-lg text-sm font-medium shadow-md hover:shadow-lg"
                            >
                              <span>View Research Paper</span>
                              <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
                            </a>
                            <a
                              href="/research1.pdf"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center space-x-2 px-5 py-2.5 border border-gray-300 dark:border-white/20 text-gray-700 dark:text-white/70 hover:bg-gray-50 dark:hover:bg-white/5 transition-all duration-300 rounded-lg text-sm font-light"
                            >
                              <span>Download PDF</span>
                              <ArrowTopRightOnSquareIcon className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                      </>
    </>
  );
}
