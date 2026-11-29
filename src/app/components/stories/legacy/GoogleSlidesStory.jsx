// Restored from the earlier version of the site (ResumeSection.jsx, deployed Oct 2026).
// Content is unchanged apart from removed emojis and back buttons; the page shell adds navigation.

export default function GoogleSlidesStory() {
  return (
    <>
<div className="space-y-6">
                        <div className="bg-white dark:bg-[#1a1a1a] rounded-lg p-4 sm:p-6 md:p-8 shadow-sm border border-gray-200 dark:border-white/10">
                          <div className="space-y-6 text-sm sm:text-base leading-relaxed font-light text-gray-700 dark:text-white/70">
                            <div>
                              <blockquote className="border-l-4 border-blue-500 dark:border-blue-400 pl-4 py-2 italic text-gray-600 dark:text-white/60 mb-6">
                                A comprehensive overview of my project development journey, showcasing the process, impact, and technical excellence behind building a modern presentation generation platform.
                              </blockquote>
                            </div>

                            {/* STAR Format */}
                            <div className="pt-4">
                              <h3 className="text-xl sm:text-2xl md:text-3xl font-light text-gray-900 dark:text-white mb-6">The Journey: STAR Format</h3>
                              
                              {/* Situation */}
                              <div className="space-y-4 mb-6">
                                <h4 className="text-lg sm:text-xl font-light text-gray-900 dark:text-white mb-3">Situation</h4>
                                <p className="text-sm sm:text-base">
                                  <strong className="font-medium text-gray-900 dark:text-white">Context:</strong> The need for an automated, customizable presentation generation system that bridges the gap between content creation and professional design. Users needed a way to create Google Slides presentations programmatically with full control over layouts, themes, and styling—something that wasn&apos;t easily achievable with existing tools.
                                </p>
                                <p className="text-sm sm:text-base">
                                  <em className="text-gray-600 dark:text-white/60">The challenge was to build a system that:</em>
                                </p>
                                <ul className="space-y-2 pl-5 sm:pl-6 list-disc text-sm sm:text-base">
                                  <li>Seamlessly integrates with Google Slides API</li>
                                  <li>Provides a flexible design system with theme management</li>
                                  <li>Offers real-time preview capabilities</li>
                                  <li>Manages complex slide layouts and content models</li>
                                  <li>Ensures data persistence and user isolation</li>
                                </ul>
                              </div>

                              {/* Task */}
                              <div className="space-y-4 mb-6">
                                <h4 className="text-lg sm:text-xl font-light text-gray-900 dark:text-white mb-3">Task</h4>
                                <p className="text-sm sm:text-base">
                                  <strong className="font-medium text-gray-900 dark:text-white">Objective:</strong> Develop a full-stack web application that allows users to create, customize, and generate professional Google Slides presentations with a comprehensive design system, theme management, and real-time preview capabilities.
                                </p>
                                <p className="text-sm sm:text-base">
                                  <em className="text-gray-600 dark:text-white/60">Key requirements:</em>
                                </p>
                                <ul className="space-y-2 pl-5 sm:pl-6 list-disc text-sm sm:text-base">
                                  <li>Build a modern React frontend with Google Slides-like interface</li>
                                  <li>Create a robust TypeScript/Express backend with Google OAuth integration</li>
                                  <li>Implement a comprehensive design system with theme tokens and layout registry</li>
                                  <li>Design database schema for persistent theme storage and user management</li>
                                  <li>Integrate Google Slides API for seamless presentation generation</li>
                                  <li>Provide real-time preview and theme customization at both presentation and slide levels</li>
                                </ul>
                              </div>

                              {/* Action */}
                              <div className="space-y-4 mb-6">
                                <h4 className="text-lg sm:text-xl font-light text-gray-900 dark:text-white mb-3">Action</h4>
                                <p className="text-sm sm:text-base mb-4">
                                  <strong className="font-medium text-gray-900 dark:text-white">Approach:</strong> Implemented a modular, service-oriented architecture with clear separation of concerns, focusing on scalability, maintainability, and user experience.
                                </p>
                                
                                <div className="mb-4">
                                  <strong className="font-medium text-gray-900 dark:text-white">Architecture & Design:</strong>
                                  <ul className="space-y-2 pl-5 sm:pl-6 list-disc text-sm sm:text-base mt-2">
                                    <li><strong>Frontend:</strong> Built with React 19, TypeScript, and Vite for modern development experience</li>
                                    <li><strong>Backend:</strong> Express.js with TypeScript, implementing interface-based design patterns</li>
                                    <li><strong>Database:</strong> PostgreSQL (Neon DB) for user data and theme persistence, MongoDB for presentation storage</li>
                                    <li><strong>Authentication:</strong> Google OAuth 2.0 with session-based authentication</li>
                                    <li><strong>API Integration:</strong> Google Slides API for presentation generation and manipulation</li>
                                  </ul>
                                </div>

                                <div className="mb-4">
                                  <strong className="font-medium text-gray-900 dark:text-white">Key Implementation Steps:</strong>
                                  <div className="space-y-4 mt-4 pl-4 border-l-2 border-gray-200 dark:border-white/20">
                                    <div>
                                      <strong className="text-gray-900 dark:text-white">1. Design System Foundation</strong>
                                      <ul className="space-y-1 pl-4 mt-2 text-sm sm:text-base">
                                        <li>• Created comprehensive design tokens system with colors, typography, spacing, shadows, and transitions</li>
                                        <li>• Implemented 5 pre-built themes inspired by Google Slides</li>
                                        <li>• Built ThemeManager singleton service for centralized theme operations</li>
                                        <li>• Developed CSS custom properties injection for dynamic theme application</li>
                                      </ul>
                                    </div>
                                    <div>
                                      <strong className="text-gray-900 dark:text-white">2. Layout System Architecture</strong>
                                      <ul className="space-y-1 pl-4 mt-2 text-sm sm:text-base">
                                        <li>• Created modular layout registry pattern supporting 7 slide layouts</li>
                                        <li>• Implemented Zod schema validation for type-safe layout definitions</li>
                                        <li>• Built flexible placeholder system that maps user inputs to Google Slides placeholders</li>
                                      </ul>
                                    </div>
                                    <div>
                                      <strong className="text-gray-900 dark:text-white">3. Theme Management System</strong>
                                      <ul className="space-y-1 pl-4 mt-2 text-sm sm:text-base">
                                        <li>• Implemented multi-level theme application (presentation-level and slide-level)</li>
                                        <li>• Created theme inheritance system where slides inherit presentation theme by default</li>
                                        <li>• Built ThemeDashboard, ThemeCreator, and ThemeSelector components</li>
                                        <li>• Developed real-time theme preview with instant visual feedback</li>
                                      </ul>
                                    </div>
                                    <div>
                                      <strong className="text-gray-900 dark:text-white">4. Database Integration</strong>
                                      <ul className="space-y-1 pl-4 mt-2 text-sm sm:text-base">
                                        <li>• Designed theme_schema table with proper indexing for efficient queries</li>
                                        <li>• Implemented user ownership validation for theme CRUD operations</li>
                                        <li>• Created NeonDBService with connection pooling for scalability</li>
                                      </ul>
                                    </div>
                                    <div>
                                      <strong className="text-gray-900 dark:text-white">5. Google Slides API Integration</strong>
                                      <ul className="space-y-1 pl-4 mt-2 text-sm sm:text-base">
                                        <li>• Created slide generator that maps internal layouts to Google Slides predefined layouts</li>
                                        <li>• Implemented batch update operations for efficient slide creation</li>
                                        <li>• Built theme application system that converts hex colors to RGB for Google Slides API</li>
                                      </ul>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Result */}
                              <div className="space-y-4">
                                <h4 className="text-lg sm:text-xl font-light text-gray-900 dark:text-white mb-3">Result</h4>
                                <p className="text-sm sm:text-base mb-4">
                                  <strong className="font-medium text-gray-900 dark:text-white">Outcome:</strong> Successfully delivered a production-ready, full-stack application that enables users to create professional presentations with unprecedented customization and control.
                                </p>
                                <div className="mb-4">
                                  <strong className="font-medium text-gray-900 dark:text-white">Quantifiable Results:</strong>
                                  <ul className="space-y-2 pl-5 sm:pl-6 list-disc text-sm sm:text-base mt-2">
                                    <li><strong>7 Slide Layouts</strong> implemented with full Google Slides API integration</li>
                                    <li><strong>5 Pre-built Themes</strong> + unlimited custom themes with database persistence</li>
                                    <li><strong>Multi-level Theme System</strong> (presentation + slide-level overrides)</li>
                                    <li><strong>Real-time Preview</strong> with instant visual feedback</li>
                                    <li><strong>100% Type Safety</strong> with TypeScript on backend and Zod schema validation</li>
                                    <li><strong>Scalable Architecture</strong> with service-oriented design and database connection pooling</li>
                                    <li><strong>Production Deployment</strong> configured with Vercel</li>
                                  </ul>
                                </div>
                              </div>
                            </div>

                            {/* Skills & Tools */}
                            <div className="pt-6 border-t border-gray-200 dark:border-white/10">
                              <h3 className="text-xl sm:text-2xl md:text-3xl font-light text-gray-900 dark:text-white mb-4">Skills & Tools Applied</h3>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Frontend</h4>
                                  <p className="text-sm sm:text-base">React 19, TypeScript, Vite, CSS3, Material Design</p>
                                </div>
                                <div>
                                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Backend</h4>
                                  <p className="text-sm sm:text-base">Node.js, Express.js, TypeScript, RESTful APIs</p>
                                </div>
                                <div>
                                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Database</h4>
                                  <p className="text-sm sm:text-base">PostgreSQL (Neon DB), MongoDB, JSONB</p>
                                </div>
                                <div>
                                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">APIs</h4>
                                  <p className="text-sm sm:text-base">Google Slides API, Google Drive API, OAuth 2.0</p>
                                </div>
                              </div>
                            </div>

                            {/* Impact */}
                            <div className="pt-6 border-t border-gray-200 dark:border-white/10">
                              <h3 className="text-xl sm:text-2xl md:text-3xl font-light text-gray-900 dark:text-white mb-4">Impact & Outcomes</h3>
                              <div className="space-y-4">
                                <div>
                                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Technical Impact</h4>
                                  <ul className="space-y-2 pl-5 sm:pl-6 list-disc text-sm sm:text-base">
                                    <li><strong>Modular Architecture:</strong> Service-oriented design enables easy addition of new features</li>
                                    <li><strong>Database Design:</strong> Normalized schema with proper indexing supports growing user base</li>
                                    <li><strong>Type Safety:</strong> TypeScript throughout backend ensures compile-time error detection</li>
                                    <li><strong>Code Quality:</strong> Interface-based design enables easy testing and mocking</li>
                                    <li><strong>Maintainability:</strong> Clear separation of concerns improves code readability</li>
                                  </ul>
                                </div>
                                <div>
                                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">User Impact</h4>
                                  <ul className="space-y-2 pl-5 sm:pl-6 list-disc text-sm sm:text-base">
                                    <li><strong>Time Savings:</strong> Automated presentation generation reduces manual work from hours to minutes</li>
                                    <li><strong>Real-time Preview:</strong> Instant feedback eliminates guesswork and reduces iteration cycles</li>
                                    <li><strong>Theme Reusability:</strong> Save and reuse themes across presentations, maintaining brand consistency</li>
                                    <li><strong>Cross-Device Access:</strong> Database persistence enables access from any device</li>
                                    <li><strong>Intuitive UX:</strong> Google Slides-like interface feels familiar and requires minimal learning curve</li>
                                  </ul>
                                </div>
                                <div>
                                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Learning & Growth</h4>
                                  <ul className="space-y-2 pl-5 sm:pl-6 list-disc text-sm sm:text-base">
                                    <li><strong>Google Slides API:</strong> Deep understanding of API capabilities, batch operations, and placeholder mapping</li>
                                    <li><strong>Serverless Databases:</strong> Experience with Neon DB serverless PostgreSQL and connection pooling</li>
                                    <li><strong>TypeScript Patterns:</strong> Interface-based design, generic types, and type inference</li>
                                    <li><strong>Design Systems:</strong> Comprehensive design token implementation and theme management</li>
                                    <li><strong>OAuth 2.0:</strong> Complete OAuth flow implementation with token refresh and session management</li>
                                  </ul>
                                </div>
                              </div>
                            </div>

                            {/* Target Audience */}
                            <div className="pt-6 border-t border-gray-200 dark:border-white/10">
                              <h3 className="text-xl sm:text-2xl md:text-3xl font-light text-gray-900 dark:text-white mb-4">Target Audience</h3>
                              <div className="space-y-4">
                                <div>
                                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Primary Users</h4>
                                  <p className="text-sm sm:text-base mb-3">
                                    <strong>Recruiters & Hiring Managers:</strong> This project demonstrates full-stack development capabilities, API integration skills, and modern web development practices. It showcases architecture decisions, code quality, system design, and scalability considerations.
                                  </p>
                                  <p className="text-sm sm:text-base">
                                    <strong>Who This Project Appeals To:</strong>
                                  </p>
                                  <ul className="space-y-2 pl-5 sm:pl-6 list-disc text-sm sm:text-base mt-2">
                                    <li>Companies seeking full-stack developers with React, TypeScript, and Node.js expertise</li>
                                    <li>Organizations valuing clean architecture, maintainable code, and scalable solutions</li>
                                    <li>Teams looking for developers who can integrate complex third-party APIs (Google Workspace)</li>
                                    <li>Companies interested in candidates with design system implementation experience</li>
                                  </ul>
                                </div>
                              </div>
                            </div>

                            {/* Key Challenges */}
                            <div className="pt-6 border-t border-gray-200 dark:border-white/10">
                              <h3 className="text-xl sm:text-2xl md:text-3xl font-light text-gray-900 dark:text-white mb-4">Key Challenges & Solutions</h3>
                              <div className="space-y-6">
                                <div>
                                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Challenge 1: Google Slides API Placeholder Mapping</h4>
                                  <p className="text-sm sm:text-base mb-2">
                                    <strong>Problem:</strong> Mapping internal layout system to Google Slides API placeholders required understanding complex API structure and placeholder types.
                                  </p>
                                  <p className="text-sm sm:text-base">
                                    <strong>Solution:</strong> Created placeholder mapping system that identifies placeholder types, built layout registry that maps internal layouts to Google Slides predefined layouts, and implemented batch update operations for efficient slide creation.
                                  </p>
                                </div>
                                <div>
                                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Challenge 2: Theme Persistence and User Isolation</h4>
                                  <p className="text-sm sm:text-base mb-2">
                                    <strong>Problem:</strong> Moving from localStorage to database while maintaining user isolation and ensuring data integrity.
                                  </p>
                                  <p className="text-sm sm:text-base">
                                    <strong>Solution:</strong> Designed PostgreSQL schema with user ownership validation, implemented user isolation at database level with foreign key constraints, and created migration system from localStorage to database.
                                  </p>
                                </div>
                                <div>
                                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Challenge 3: Real-time Theme Application</h4>
                                  <p className="text-sm sm:text-base mb-2">
                                    <strong>Problem:</strong> Applying theme changes instantly across presentation and individual slides without performance issues.
                                  </p>
                                  <p className="text-sm sm:text-base">
                                    <strong>Solution:</strong> Implemented CSS custom properties for dynamic theme injection, created event-driven theme change system, and optimized CSS application to prevent layout shifts.
                                  </p>
                                </div>
                              </div>
                            </div>

                            {/* Project Highlights */}
                            <div className="pt-6 border-t border-gray-200 dark:border-white/10">
                              <h3 className="text-xl sm:text-2xl md:text-3xl font-light text-gray-900 dark:text-white mb-4">Project Highlights</h3>
                              <div className="space-y-4">
                                <div>
                                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">What Makes This Project Stand Out</h4>
                                  <ul className="space-y-2 pl-5 sm:pl-6 list-disc text-sm sm:text-base">
                                    <li><strong>Innovation:</strong> Multi-level theme system with presentation-level and slide-level overrides</li>
                                    <li><strong>Technical Excellence:</strong> Full-stack TypeScript with type safety from frontend to backend</li>
                                    <li><strong>User-Centric Design:</strong> Google Slides-inspired interface with real-time feedback</li>
                                    <li><strong>Production Readiness:</strong> Deployment configuration with Vercel and comprehensive error handling</li>
                                    <li><strong>Scalability:</strong> Architecture supports future features like theme sharing, collaboration, and marketplace</li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
    </>
  );
}
