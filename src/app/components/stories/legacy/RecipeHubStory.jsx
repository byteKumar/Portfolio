// Restored from the earlier version of the site (ResumeSection.jsx, deployed Oct 2026).
// Content is unchanged apart from removed emojis and back buttons; the page shell adds navigation.

export default function RecipeHubStory() {
  return (
    <>
<div className="space-y-6">
                        <div className="bg-white dark:bg-[#1a1a1a] rounded-lg p-4 sm:p-6 md:p-8 shadow-sm border border-gray-200 dark:border-white/10">
                          <div className="space-y-6 text-sm sm:text-base leading-relaxed font-light text-gray-700 dark:text-white/70">
                            <div>
                              <blockquote className="border-l-4 border-blue-500 dark:border-blue-400 pl-4 py-2 italic text-gray-600 dark:text-white/60 mb-6">
                                A comprehensive overview of my project development journey, showcasing the process, impact, and technical excellence behind building a full-stack MERN web application for browsing, searching, and saving favorite recipes.
                              </blockquote>
                            </div>

                            {/* STAR Format */}
                            <div className="pt-4">
                              <h3 className="text-xl sm:text-2xl md:text-3xl font-light text-gray-900 dark:text-white mb-6">The Journey: STAR Format</h3>
                              
                              {/* Situation */}
                              <div className="space-y-4 mb-6">
                                <h4 className="text-lg sm:text-xl font-light text-gray-900 dark:text-white mb-3">Situation</h4>
                                <p className="text-sm sm:text-base">
                                  <strong className="font-medium text-gray-900 dark:text-white">Context:</strong> Users need a centralized platform to browse, search, and save their favorite recipes. Existing solutions often lack personalization, authentication, and a seamless user experience. There was a need for a full-stack web application that combines recipe discovery, user authentication, content management, and personalized recipe feeds in a single, intuitive platform.
                                </p>
                                <p className="text-sm sm:text-base">
                                  <em className="text-gray-600 dark:text-white/60">The challenge was to build a system that:</em>
                                </p>
                                <ul className="space-y-2 pl-5 sm:pl-6 list-disc text-sm sm:text-base">
                                  <li>Provides an intuitive interface for browsing and searching recipes</li>
                                  <li>Implements secure user authentication and authorization</li>
                                  <li>Enables users to save and manage their favorite recipes</li>
                                  <li>Offers personalized recipe feeds based on user preferences</li>
                                  <li>Supports content editing and recipe management</li>
                                  <li>Delivers a responsive, modern user experience across devices</li>
                                  <li>Handles large-scale data efficiently with MongoDB</li>
                                </ul>
                              </div>

                              {/* Task */}
                              <div className="space-y-4 mb-6">
                                <h4 className="text-lg sm:text-xl font-light text-gray-900 dark:text-white mb-3">Task</h4>
                                <p className="text-sm sm:text-base">
                                  <strong className="font-medium text-gray-900 dark:text-white">Objective:</strong> Develop a full-stack MERN web application that allows users to browse, search, and save their favorite recipes, with integrated authentication, content editing, and personalized recipe feeds to elevate user retention and engagement.
                                </p>
                                <p className="text-sm sm:text-base">
                                  <em className="text-gray-600 dark:text-white/60">Key requirements:</em>
                                </p>
                                <ul className="space-y-2 pl-5 sm:pl-6 list-disc text-sm sm:text-base">
                                  <li>Build a modern React frontend with TypeScript for type safety</li>
                                  <li>Create a robust Node.js/Express backend with RESTful API architecture</li>
                                  <li>Implement MongoDB database for recipe storage and user management</li>
                                  <li>Develop secure authentication system with JWT tokens</li>
                                  <li>Integrate Redux for state management and data flow</li>
                                  <li>Design responsive UI with modern design principles</li>
                                  <li>Implement search functionality and recipe filtering</li>
                                  <li>Create personalized recipe feeds based on user preferences</li>
                                </ul>
                              </div>

                              {/* Action */}
                              <div className="space-y-4 mb-6">
                                <h4 className="text-lg sm:text-xl font-light text-gray-900 dark:text-white mb-3">Action</h4>
                                <p className="text-sm sm:text-base mb-4">
                                  <strong className="font-medium text-gray-900 dark:text-white">Approach:</strong> Implemented a full-stack MERN application with TypeScript for type safety, Redux for state management, RESTful API architecture, and MongoDB for data persistence, creating a scalable, maintainable solution with modern development practices.
                                </p>
                                
                                <div className="mb-4">
                                  <strong className="font-medium text-gray-900 dark:text-white">Architecture & Design:</strong>
                                  <ul className="space-y-2 pl-5 sm:pl-6 list-disc text-sm sm:text-base mt-2">
                                    <li><strong>Frontend:</strong> React with TypeScript, Redux for state management, Create React App</li>
                                    <li><strong>Backend:</strong> Node.js with Express.js, TypeScript for type safety</li>
                                    <li><strong>Database:</strong> MongoDB for document storage with Mongoose ODM</li>
                                    <li><strong>API:</strong> RESTful API architecture with proper error handling</li>
                                    <li><strong>Authentication:</strong> JWT-based authentication with secure token management</li>
                                    <li><strong>State Management:</strong> Redux for centralized state and data flow</li>
                                  </ul>
                                </div>

                                <div className="mb-4">
                                  <strong className="font-medium text-gray-900 dark:text-white">Key Implementation Steps:</strong>
                                  <div className="space-y-4 mt-4 pl-4 border-l-2 border-gray-200 dark:border-white/20">
                                    <div>
                                      <strong className="text-gray-900 dark:text-white">1. Frontend Development</strong>
                                      <ul className="space-y-1 pl-4 mt-2 text-sm sm:text-base">
                                        <li>• Built React application with TypeScript for type safety and better developer experience</li>
                                        <li>• Implemented Redux for centralized state management and data flow</li>
                                        <li>• Created responsive UI components with modern design principles</li>
                                        <li>• Developed recipe browsing, search, and filtering interfaces</li>
                                        <li>• Built user authentication UI with login and registration forms</li>
                                        <li>• Designed personalized recipe feed component with user preferences</li>
                                      </ul>
                                    </div>
                                    <div>
                                      <strong className="text-gray-900 dark:text-white">2. Backend API Development</strong>
                                      <ul className="space-y-1 pl-4 mt-2 text-sm sm:text-base">
                                        <li>• Created Express.js server with TypeScript for type-safe backend development</li>
                                        <li>• Implemented RESTful API endpoints for recipes, users, and authentication</li>
                                        <li>• Built secure authentication middleware with JWT token validation</li>
                                        <li>• Developed recipe CRUD operations with proper error handling</li>
                                        <li>• Created search and filtering endpoints with MongoDB query optimization</li>
                                        <li>• Implemented user profile management and recipe saving functionality</li>
                                      </ul>
                                    </div>
                                    <div>
                                      <strong className="text-gray-900 dark:text-white">3. Database Design & Integration</strong>
                                      <ul className="space-y-1 pl-4 mt-2 text-sm sm:text-base">
                                        <li>• Designed MongoDB schema for recipes, users, and saved recipes</li>
                                        <li>• Implemented Mongoose ODM for database operations and validation</li>
                                        <li>• Created indexes for efficient recipe search and filtering</li>
                                        <li>• Built user-recipe relationships for saved recipes and favorites</li>
                                        <li>• Implemented data validation and error handling at database level</li>
                                      </ul>
                                    </div>
                                    <div>
                                      <strong className="text-gray-900 dark:text-white">4. Authentication & Authorization</strong>
                                      <ul className="space-y-1 pl-4 mt-2 text-sm sm:text-base">
                                        <li>• Implemented JWT-based authentication with secure token generation</li>
                                        <li>• Created user registration and login endpoints with password hashing</li>
                                        <li>• Built authentication middleware for protected routes</li>
                                        <li>• Implemented token refresh mechanism for session management</li>
                                        <li>• Added user authorization for recipe editing and management</li>
                                      </ul>
                                    </div>
                                    <div>
                                      <strong className="text-gray-900 dark:text-white">5. State Management & Data Flow</strong>
                                      <ul className="space-y-1 pl-4 mt-2 text-sm sm:text-base">
                                        <li>• Integrated Redux for centralized state management</li>
                                        <li>• Created Redux actions and reducers for recipes, users, and authentication</li>
                                        <li>• Implemented async actions with Redux Thunk for API calls</li>
                                        <li>• Built state persistence for user sessions and preferences</li>
                                        <li>• Designed efficient data flow from API to UI components</li>
                                      </ul>
                                    </div>
                                    <div>
                                      <strong className="text-gray-900 dark:text-white">6. Search & Personalization</strong>
                                      <ul className="space-y-1 pl-4 mt-2 text-sm sm:text-base">
                                        <li>• Implemented recipe search functionality with MongoDB text search</li>
                                        <li>• Created filtering options (category, cuisine, difficulty, time)</li>
                                        <li>• Built personalized recipe feed based on user preferences and saved recipes</li>
                                        <li>• Developed recommendation system using user interaction data</li>
                                        <li>• Optimized search queries for performance and scalability</li>
                                      </ul>
                                    </div>
                                    <div>
                                      <strong className="text-gray-900 dark:text-white">7. Content Management</strong>
                                      <ul className="space-y-1 pl-4 mt-2 text-sm sm:text-base">
                                        <li>• Built recipe creation and editing interface with rich text support</li>
                                        <li>• Implemented image upload and management for recipe photos</li>
                                        <li>• Created recipe saving and favorite functionality</li>
                                        <li>• Developed user recipe collections and organization features</li>
                                        <li>• Added content validation and moderation capabilities</li>
                                      </ul>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Result */}
                              <div className="space-y-4">
                                <h4 className="text-lg sm:text-xl font-light text-gray-900 dark:text-white mb-3">Result</h4>
                                <p className="text-sm sm:text-base mb-4">
                                  <strong className="font-medium text-gray-900 dark:text-white">Outcome:</strong> Successfully delivered a production-ready, full-stack MERN web application that enables users to browse, search, and save their favorite recipes with integrated authentication, personalized feeds, and content management, driving user retention and engagement.
                                </p>
                                <div className="mb-4">
                                  <strong className="font-medium text-gray-900 dark:text-white">Quantifiable Results:</strong>
                                  <ul className="space-y-2 pl-5 sm:pl-6 list-disc text-sm sm:text-base mt-2">
                                    <li><strong>Full-Stack MERN Application</strong> with React, Node.js, Express, and MongoDB</li>
                                    <li><strong>TypeScript Integration</strong> for type safety across frontend and backend</li>
                                    <li><strong>Redux State Management</strong> for efficient data flow and state handling</li>
                                    <li><strong>Secure Authentication</strong> with JWT tokens and password hashing</li>
                                    <li><strong>RESTful API Architecture</strong> with proper error handling and validation</li>
                                    <li><strong>Personalized Recipe Feeds</strong> based on user preferences and saved recipes</li>
                                    <li><strong>Search & Filtering</strong> functionality with MongoDB text search</li>
                                    <li><strong>Recipe Management</strong> with CRUD operations and content editing</li>
                                  </ul>
                                </div>
                                <div className="mb-4">
                                  <strong className="font-medium text-gray-900 dark:text-white">Qualitative Achievements:</strong>
                                  <ul className="space-y-2 pl-5 sm:pl-6 list-disc text-sm sm:text-base mt-2">
                                    <li><strong>User Experience:</strong> Intuitive interface with responsive design across devices</li>
                                    <li><strong>Code Quality:</strong> TypeScript ensures type safety and reduces runtime errors</li>
                                    <li><strong>Scalability:</strong> MongoDB and RESTful API architecture support growing user base</li>
                                    <li><strong>Maintainability:</strong> Redux and modular architecture enable easy feature additions</li>
                                    <li><strong>Security:</strong> JWT authentication and password hashing ensure user data protection</li>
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
                                  <p className="text-sm sm:text-base">React, TypeScript, Redux, Create React App, HTML5, CSS3</p>
                                </div>
                                <div>
                                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Backend</h4>
                                  <p className="text-sm sm:text-base">Node.js, Express.js, TypeScript, RESTful APIs</p>
                                </div>
                                <div>
                                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Database</h4>
                                  <p className="text-sm sm:text-base">MongoDB, Mongoose ODM, Indexing, Query Optimization</p>
                                </div>
                                <div>
                                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Authentication & Security</h4>
                                  <p className="text-sm sm:text-base">JWT Tokens, Password Hashing, Secure Authentication</p>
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
                                    <li><strong>Full-Stack Development:</strong> Demonstrated expertise in MERN stack with TypeScript integration</li>
                                    <li><strong>State Management:</strong> Redux implementation for efficient data flow and centralized state</li>
                                    <li><strong>API Design:</strong> RESTful API architecture with proper error handling and validation</li>
                                    <li><strong>Database Design:</strong> MongoDB schema design with indexes for optimized queries</li>
                                    <li><strong>Type Safety:</strong> TypeScript across frontend and backend reduces bugs and improves maintainability</li>
                                  </ul>
                                </div>
                                <div>
                                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">User Impact</h4>
                                  <ul className="space-y-2 pl-5 sm:pl-6 list-disc text-sm sm:text-base">
                                    <li><strong>Recipe Discovery:</strong> Easy browsing and searching of recipes with advanced filtering</li>
                                    <li><strong>Personalization:</strong> Personalized recipe feeds based on user preferences and saved recipes</li>
                                    <li><strong>User Engagement:</strong> Recipe saving and favorite functionality drives user retention</li>
                                    <li><strong>Content Management:</strong> Recipe creation and editing capabilities enable user-generated content</li>
                                    <li><strong>Seamless Experience:</strong> Integrated authentication and responsive design across devices</li>
                                  </ul>
                                </div>
                                <div>
                                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Learning & Growth</h4>
                                  <ul className="space-y-2 pl-5 sm:pl-6 list-disc text-sm sm:text-base">
                                    <li><strong>MERN Stack Mastery:</strong> Comprehensive understanding of React, Node.js, Express, and MongoDB</li>
                                    <li><strong>TypeScript Expertise:</strong> Type safety implementation across full-stack development</li>
                                    <li><strong>State Management:</strong> Redux for complex state handling and data flow</li>
                                    <li><strong>API Development:</strong> RESTful API design with authentication and error handling</li>
                                    <li><strong>Database Design:</strong> MongoDB schema design, indexing, and query optimization</li>
                                    <li><strong>Authentication:</strong> JWT-based authentication with secure token management</li>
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
                                    <strong>Recruiters & Hiring Managers:</strong> This project demonstrates expertise in full-stack MERN development, TypeScript integration, Redux state management, and RESTful API design. It showcases the ability to build production-ready applications with authentication, data persistence, and personalized user experiences.
                                  </p>
                                  <p className="text-sm sm:text-base">
                                    <strong>Who This Project Appeals To:</strong>
                                  </p>
                                  <ul className="space-y-2 pl-5 sm:pl-6 list-disc text-sm sm:text-base mt-2">
                                    <li>Companies seeking full-stack developers with MERN stack expertise</li>
                                    <li>Organizations valuing TypeScript integration for type safety and maintainability</li>
                                    <li>Teams looking for developers who can build scalable, production-ready applications</li>
                                    <li>Companies interested in candidates with experience in state management and API design</li>
                                    <li>Organizations seeking developers who understand authentication, security, and user experience</li>
                                  </ul>
                                </div>
                              </div>
                            </div>

                            {/* Design Process */}
                            <div className="pt-6 border-t border-gray-200 dark:border-white/10">
                              <h3 className="text-xl sm:text-2xl md:text-3xl font-light text-gray-900 dark:text-white mb-4">Design Process</h3>
                              <div className="space-y-4">
                                <div>
                                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Architecture Decisions</h4>
                                  <ul className="space-y-2 pl-5 sm:pl-6 list-disc text-sm sm:text-base">
                                    <li><strong>MERN Stack:</strong> Chose React, Node.js, Express, and MongoDB for full-stack development</li>
                                    <li><strong>TypeScript:</strong> Integrated TypeScript for type safety across frontend and backend</li>
                                    <li><strong>Redux:</strong> Used Redux for centralized state management and predictable data flow</li>
                                    <li><strong>RESTful API:</strong> Designed RESTful API architecture for clear separation of concerns</li>
                                    <li><strong>MongoDB:</strong> Selected MongoDB for flexible document storage and scalability</li>
                                  </ul>
                                </div>
                                <div>
                                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Key Design Justifications</h4>
                                  <ul className="space-y-2 pl-5 sm:pl-6 list-disc text-sm sm:text-base">
                                    <li><strong>TypeScript Integration:</strong> Type safety reduces bugs and improves code maintainability</li>
                                    <li><strong>Redux State Management:</strong> Centralized state enables efficient data flow and debugging</li>
                                    <li><strong>RESTful API:</strong> Standard API design facilitates frontend-backend communication</li>
                                    <li><strong>MongoDB Schema:</strong> Flexible document structure supports recipe variations and user preferences</li>
                                    <li><strong>JWT Authentication:</strong> Stateless authentication enables scalable user sessions</li>
                                    <li><strong>Personalized Feeds:</strong> User preference-based recommendations drive engagement</li>
                                  </ul>
                                </div>
                                <div>
                                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Technical Challenges & Solutions</h4>
                                  <ul className="space-y-2 pl-5 sm:pl-6 list-disc text-sm sm:text-base">
                                    <li><strong>State Management:</strong> Implemented Redux for complex state handling and data flow</li>
                                    <li><strong>Search Performance:</strong> Created MongoDB indexes and optimized queries for fast search</li>
                                    <li><strong>Authentication:</strong> JWT token management with secure storage and refresh mechanisms</li>
                                    <li><strong>Data Persistence:</strong> MongoDB schema design with proper relationships and indexing</li>
                                    <li><strong>Type Safety:</strong> TypeScript integration across full-stack for compile-time error detection</li>
                                  </ul>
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
                                    <li><strong>Full-Stack Excellence:</strong> Complete MERN stack implementation with TypeScript integration</li>
                                    <li><strong>Production-Ready:</strong> Secure authentication, error handling, and scalable architecture</li>
                                    <li><strong>User-Centric Design:</strong> Personalized recipe feeds and intuitive browsing experience</li>
                                    <li><strong>Technical Depth:</strong> Redux state management, RESTful API design, and MongoDB optimization</li>
                                    <li><strong>Type Safety:</strong> TypeScript across frontend and backend ensures code quality</li>
                                    <li><strong>Scalability:</strong> MongoDB and RESTful API architecture support growing user base</li>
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
