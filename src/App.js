






// // //for project boards
// // import React, { useState, useEffect } from 'react';
// // import { Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom';
// // import { AuthProvider, useAuth } from './context/AuthContext';
// // import { ProjectProvider, useProjects } from './context/ProjectContext';
 
// // import Login from './components/auth/Login';
// // import Users from './components/users/Users';
// // import ProjectList from './components/projects/ProjectList';
// // import ProjectView from './components/projects/ProjectView';
// // import KanbanBoard from './components/boards/KanbanBoard';
// // import Backlog from './components/backlog/Backlog';
// // import IssueDetails from './components/issues/IssueDetails';
// // import IssueCreate from './components/issues/IssueCreate';
// // import Assets from './components/assets/Assets';
// // import Timeline from './components/timeline/Timeline';
// // import ForYou from './components/dashboard/ForYou';
// // import Notifications from './components/notifications/Notifications';
// // import { FiMenu } from 'react-icons/fi';
 
// // // PrivateRoute: Only allows authenticated users
// // function PrivateRoute({ children }) {
// //   const { user } = useAuth();
// //   return user ? children : <Navigate to="/login" replace />;
// // }
 
// // export default function App() {
// //   return (
// //     <AuthProvider>
// //       <ProjectProvider>
// //         <Routes>
// //           <Route path="/" element={<AuthLanding />} />
// //           <Route path="/login" element={<LoginRedirectAfterAuth />} />
// //           <Route path="/*" element={
// //             <PrivateRoute>
// //               <Layout />
// //             </PrivateRoute>
// //           } />
// //         </Routes>
// //       </ProjectProvider>
// //     </AuthProvider>
// //   );
// // }
 
// // function AuthLanding() {
// //   const { user } = useAuth();
// //   if (!user) {
// //     return <Navigate to="/login" replace />;
// //   } else {
// //     return <Navigate to="/for-you" replace />;
// //   }
// // }
 
// // function LoginRedirectAfterAuth() {
// //   const { user } = useAuth();
// //   const navigate = useNavigate();
 
// //   useEffect(() => {
// //     if (user) {
// //       navigate("/for-you", { replace: true });
// //     }
// //   }, [user, navigate]);
 
// //   return <Login />;
// // }
 
// // function Layout() {
// //   const { user, logout } = useAuth();
// //   const { projects } = useProjects();
 
// //   const [sidebarOpen, setSidebarOpen] = useState(true);
// //   const [currentProjectName, setCurrentProjectName] = useState(null);
 
// //   useEffect(() => {
// //     if (projects.length > 0) {
// //       setCurrentProjectName(projects[0].name);
// //     } else {
// //       setCurrentProjectName(null);
// //     }
// //   }, [projects]);
 
// //   const toggleSidebar = () => setSidebarOpen(prev => !prev);
 
// //   const sidebarStyle = {
// //     width: sidebarOpen ? '240px' : '70px',
// //     transition: 'width 0.3s ease',
// //     backgroundColor: '#111827',
// //     color: '#fff',
// //     height: '100vh',
// //     padding: '16px 12px',
// //     boxSizing: 'border-box',
// //     display: 'flex',
// //     flexDirection: 'column',
// //     justifyContent: 'space-between',
// //     boxShadow: '2px 0 8px rgba(0,0,0,0.1)'
// //   };
 
// //   const navLinkStyle = {
// //     display: 'block',
// //     padding: sidebarOpen ? '10px 16px' : '10px 0',
// //     color: '#e5e7eb',
// //     textDecoration: 'none',
// //     fontSize: '15px',
// //     margin: '6px 0',
// //     borderRadius: '6px',
// //     backgroundColor: '#1f2937',
// //     transition: 'all 0.2s ease',
// //     fontWeight: '500',
// //     textAlign: sidebarOpen ? 'left' : 'center'
// //   };
 
// //   const navLinkActiveStyle = {
// //     backgroundColor: '#ffffff',
// //     color: '#374151'
// //   };
 
// //   const contentStyle = {
// //     flex: 1,
// //     padding: '24px',
// //     backgroundColor: '#f9fafb',
// //     height: '100vh',
// //     overflowY: 'auto'
// //   };
 
// //   const topbarStyle = {
// //     display: 'flex',
// //     justifyContent: 'space-between',
// //     alignItems: 'center',
// //     backgroundColor: '#ffffff',
// //     padding: '16px 24px',
// //     borderBottom: '1px solid #e5e7eb',
// //     boxShadow: '0 1px 4px rgba(0,0,0,0.05)'
// //   };
 
// //   const appShellStyle = {
// //     display: 'flex',
// //     fontFamily: 'Segoe UI, Roboto, sans-serif',
// //     fontSize: '14px',
// //     color: '#111827'
// //   };
 
// //   const menuButtonStyle = {
// //     background: 'none',
// //     border: 'none',
// //     color: '#e5e7eb',
// //     cursor: 'pointer',
// //     marginRight: '8px',
// //     padding: '4px'
// //   };
 
// //   const userInfoStyle = {
// //     fontSize: '17px',
// //     lineHeight: '1.5',
// //     padding: '12px',
// //     backgroundColor: '#1f2937',
// //     borderRadius: '6px',
// //     marginTop: '12px'
// //   };
 
// //   const btnLinkStyle = {
// //     background: 'none',
// //     border: 'none',
// //     color: '#3b82f6',
// //     cursor: 'pointer',
// //     padding: '0',
// //     marginTop: '8px',
// //     fontSize: '13px'
// //   };
 
// //   const navItems = [
// //     { path: '/for-you', label: 'For You' },
// //     { path: '/projects', label: 'Projects' },
// //     { path: currentProjectName ? `/kanban/${currentProjectName}` : '/kanban/:name', label: 'Boards' },
// //     { path: '/assets', label: 'Assets' },
// //     { path: '/timeline', label: 'Timeline' },
// //     { path: '/users', label: 'Users' },
// //   ];
 
// //   return (
// //     <div style={appShellStyle} role="application" aria-label="Ticketing application">
// //       <aside style={sidebarStyle} aria-label="Sidebar navigation">
// //         <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
// //           <button style={menuButtonStyle} onClick={toggleSidebar} aria-label="Toggle sidebar">
// //             <FiMenu size={20} />
// //           </button>
// //           {sidebarOpen && <span style={{ fontWeight: 'bold' }}>Flow Track</span>}
// //         </div>
// //         <nav role="navigation" aria-label="Main">
// //           {navItems.map(({ path, label }) => (
// //             <NavLink
// //               key={path}
// //               to={path}
// //               style={({ isActive }) =>
// //                 isActive
// //                   ? { ...navLinkStyle, ...navLinkActiveStyle }
// //                   : navLinkStyle
// //               }
// //               end
// //             >
// //               {sidebarOpen ? label : label.charAt(0)}
// //             </NavLink>
// //           ))}
// //         </nav>
// //         <div>
// //           {user ? (
// //             <div style={userInfoStyle} aria-label="User Profile">
// //               <div><strong>{user.name}</strong></div>
// //               <div>{user.email}</div>
// //               <button style={btnLinkStyle} onClick={logout}>Sign out</button>
// //             </div>
// //           ) : (
// //             <NavLink to="/login" style={navLinkStyle}>Sign in</NavLink>
// //           )}
// //         </div>
// //       </aside>
// //       <div style={contentStyle}>
// //         <header style={topbarStyle} role="banner">
// //           <div>
// //             <h1 style={{ margin: 0, fontSize: '20px' }}>Flow Track</h1>
// //           </div>
// //           <div style={{ fontSize: '12px', color: '#666' }}>Accessible demo • keyboard friendly</div>
// //         </header>
// //         <main id="main" tabIndex="-1" role="main">
// //           <Routes>
// //             <Route path="/projects" element={<ProjectList />} />
// //             <Route path="/projects/:id" element={<ProjectView />} />
// //             <Route path="/kanban/:name" element={<KanbanBoard />} />
// //             <Route path="/backlog/:id" element={<Backlog />} />
// //             <Route path="/issues/new" element={<IssueCreate />} />
// //             <Route path="/issues/:id" element={<IssueDetails />} />
// //             <Route path="/assets" element={<Assets />} />
// //             <Route path="/timeline" element={<Timeline />} />
// //             <Route path="/users" element={<Users />} />
// //             <Route path="/notifications" element={<Notifications />} />
// //             <Route path="/for-you" element={<ForYou />} />
// //             <Route path="*" element={<Navigate to="/for-you" replace />} />
// //           </Routes>
// //         </main>
// //       </div>
// //     </div>
// //   );
// // }









// // import React, { useState, useEffect } from 'react';
// // import { Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom';
// // import { AuthProvider, useAuth } from './context/AuthContext';
// // import { ProjectProvider, useProjects } from './context/ProjectContext';
 
// // import Login from './components/auth/Login';
// // import Users from './components/users/Users';
// // import ProjectList from './components/projects/ProjectList';
// // import ProjectView from './components/projects/ProjectView';
// // import KanbanBoard from './components/boards/KanbanBoard';
// // import Backlog from './components/backlog/Backlog';
// // import IssueDetails from './components/issues/IssueDetails';
// // import IssueCreate from './components/issues/IssueCreate';
// // import Assets from './components/assets/Assets';
// // import Timeline from './components/timeline/Timeline';
// // import ForYou from './components/dashboard/ForYou';
// // import Notifications from './components/notifications/Notifications';
// // import { FiMenu } from 'react-icons/fi';
 
// // // PrivateRoute: Only allows authenticated users
// // function PrivateRoute({ children }) {
// //   const { user } = useAuth();
// //   return user ? children : <Navigate to="/login" replace />;
// // }
 
// // export default function App() {
// //   return (
// //     <AuthProvider>
// //       <ProjectProvider>
// //         <Routes>
// //           <Route path="/" element={<AuthLanding />} />
// //           <Route path="/login" element={<LoginRedirectAfterAuth />} />
// //           <Route path="/*" element={
// //             <PrivateRoute>
// //               <Layout />
// //             </PrivateRoute>
// //           } />
// //         </Routes>
// //       </ProjectProvider>
// //     </AuthProvider>
// //   );
// // }
 
// // function AuthLanding() {
// //   const { user } = useAuth();
// //   if (!user) {
// //     return <Navigate to="/login" replace />;
// //   } else {
// //     return <Navigate to="/for-you" replace />;
// //   }
// // }
 
// // function LoginRedirectAfterAuth() {
// //   const { user } = useAuth();
// //   const navigate = useNavigate();
 
// //   useEffect(() => {
// //     if (user) {
// //       navigate("/for-you", { replace: true });
// //     }
// //   }, [user, navigate]);
 
// //   return <Login />;
// // }
 
// // function Layout() {
// //   const { user, logout } = useAuth();
// //   const { projects } = useProjects();
 
// //   const [sidebarOpen, setSidebarOpen] = useState(true);
// //   const [currentProjectName, setCurrentProjectName] = useState(null);
 
// //   useEffect(() => {
// //     if (projects.length > 0) {
// //       setCurrentProjectName(projects[0].name);
// //     } else {
// //       setCurrentProjectName(null);
// //     }
// //   }, [projects]);
 
// //   const toggleSidebar = () => setSidebarOpen(prev => !prev);
 
// //   const sidebarStyle = {
// //     width: sidebarOpen ? '240px' : '70px',
// //     transition: 'width 0.3s ease',
// //     backgroundColor: '#111827',
// //     color: '#fff',
// //     height: '100vh',
// //     padding: '16px 12px',
// //     boxSizing: 'border-box',
// //     display: 'flex',
// //     flexDirection: 'column',
// //     justifyContent: 'space-between',
// //     boxShadow: '2px 0 8px rgba(0,0,0,0.1)',
// //     position: 'fixed',
// //     left: 0,
// //     top: 0,
// //     zIndex: 1000
// //   };
 
// //   const navLinkStyle = {
// //     display: 'flex',
// //     alignItems: 'center',
// //     padding: '12px 16px',
// //     color: '#d1d5db',
// //     textDecoration: 'none',
// //     fontSize: '15px',
// //     margin: '4px 0',
// //     borderRadius: '8px',
// //     transition: 'all 0.2s ease',
// //     fontWeight: '500',
// //     gap: '12px'
// //   };
 
// //   const navLinkActiveStyle = {
// //     backgroundColor: '#374151',
// //     color: '#ffffff'
// //   };
 
// //   const contentStyle = {
// //     flex: 1,
// //     padding: '24px',
// //     backgroundColor: '#f9fafb',
// //     height: '100vh',
// //     overflowY: 'auto',
// //     marginLeft: sidebarOpen ? '240px' : '70px',
// //     transition: 'margin-left 0.3s ease'
// //   };
 
// //   const topbarStyle = {
// //     display: 'flex',
// //     justifyContent: 'space-between',
// //     alignItems: 'center',
// //     backgroundColor: '#ffffff',
// //     padding: '16px 24px',
// //     borderBottom: '1px solid #e5e7eb',
// //     boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
// //     margin: '-24px -24px 24px -24px'
// //   };
 
// //   const appShellStyle = {
// //     display: 'flex',
// //     fontFamily: 'Segoe UI, Roboto, sans-serif',
// //     fontSize: '14px',
// //     color: '#111827',
// //     minHeight: '100vh'
// //   };
 
// //   const menuButtonStyle = {
// //     background: 'none',
// //     border: 'none',
// //     color: '#9ca3af',
// //     cursor: 'pointer',
// //     padding: '8px',
// //     borderRadius: '6px',
// //     transition: 'background-color 0.2s ease'
// //   };
 
// //   const userInfoStyle = {
// //     fontSize: '14px',
// //     lineHeight: '1.4',
// //     padding: '16px',
// //     backgroundColor: '#1f2937',
// //     borderRadius: '8px',
// //     marginTop: '12px',
// //     border: '1px solid #374151'
// //   };
 
// //   const btnLinkStyle = {
// //     background: 'none',
// //     border: 'none',
// //     color: '#60a5fa',
// //     cursor: 'pointer',
// //     padding: '0',
// //     marginTop: '8px',
// //     fontSize: '13px',
// //     textDecoration: 'underline'
// //   };
 
// //   const logoStyle = {
// //     fontSize: '20px',
// //     fontWeight: 'bold',
// //     color: '#ffffff',
// //     marginBottom: '24px',
// //     padding: '0 8px'
// //   };
 
// //   const navSectionStyle = {
// //     marginBottom: '24px'
// //   };
 
// //   const navSectionTitleStyle = {
// //     fontSize: '12px',
// //     color: '#9ca3af',
// //     textTransform: 'uppercase',
// //     fontWeight: '600',
// //     letterSpacing: '0.05em',
// //     padding: '8px 16px',
// //     marginBottom: '8px'
// //   };
 
// //   const navItems = [
// //     { path: '/for-you', label: 'For You', icon: '⭐' },
// //     { path: '/projects', label: 'Projects', icon: '📁' },
// //     { path: currentProjectName ? `/kanban/${currentProjectName}` : '/kanban/:name', label: 'Boards', icon: '📊' },
// //     { path: '/assets', label: 'Assets', icon: '🖼️' },
// //     { path: '/timeline', label: 'Timeline', icon: '📅' },
// //     { path: '/users', label: 'Users', icon: '👥' },
// //   ];
 
// //   return (
// //     <div style={appShellStyle} role="application" aria-label="Ticketing application">
// //       <aside style={sidebarStyle} aria-label="Sidebar navigation">
// //         <div style={navSectionStyle}>
// //           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
// //             {sidebarOpen && <div style={logoStyle}>FLOW TRACK</div>}
// //             <button 
// //               style={menuButtonStyle} 
// //               onClick={toggleSidebar} 
// //               aria-label="Toggle sidebar"
// //               onMouseOver={(e) => e.target.style.backgroundColor = '#374151'}
// //               onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
// //             >
// //               <FiMenu size={20} />
// //             </button>
// //           </div>
          
// //           <nav role="navigation" aria-label="Main">
// //             <div style={navSectionTitleStyle}>Navigation</div>
// //             {navItems.map(({ path, label, icon }) => (
// //               <NavLink
// //                 key={path}
// //                 to={path}
// //                 style={({ isActive }) =>
// //                   isActive
// //                     ? { ...navLinkStyle, ...navLinkActiveStyle }
// //                     : navLinkStyle
// //                 }
// //                 end
// //               >
// //                 <span style={{ fontSize: '18px' }}>{icon}</span>
// //                 {sidebarOpen && <span>{label}</span>}
// //               </NavLink>
// //             ))}
// //           </nav>
// //         </div>
        
// //         <div style={navSectionStyle}>
// //           {user ? (
// //             <div style={userInfoStyle} aria-label="User Profile">
// //               {sidebarOpen ? (
// //                 <>
// //                   <div style={{ fontWeight: '600', marginBottom: '4px' }}>{user.name}</div>
// //                   <div style={{ color: '#9ca3af', fontSize: '13px', marginBottom: '8px' }}>{user.email}</div>
// //                   <button 
// //                     style={btnLinkStyle} 
// //                     onClick={logout}
// //                     onMouseOver={(e) => e.target.style.color = '#93c5fd'}
// //                     onMouseOut={(e) => e.target.style.color = '#60a5fa'}
// //                   >
// //                     Sign out
// //                   </button>
// //                 </>
// //               ) : (
// //                 <div style={{ textAlign: 'center', color: '#9ca3af' }}>👤</div>
// //               )}
// //             </div>
// //           ) : (
// //             <NavLink to="/login" style={navLinkStyle}>
// //               <span style={{ fontSize: '18px' }}>🔐</span>
// //               {sidebarOpen && <span>Sign in</span>}
// //             </NavLink>
// //           )}
// //         </div>
// //       </aside>
      
// //       <div style={contentStyle}>
// //         <header style={topbarStyle} role="banner">
// //           <div>
// //             <h1 style={{ margin: 0, fontSize: '24px', fontWeight: '600', color: '#111827' }}>Flow Track</h1>
// //           </div>
// //           <div style={{ fontSize: '14px', color: '#6b7280' }}>Accessible demo • keyboard friendly</div>
// //         </header>
        
// //         <main id="main" tabIndex="-1" role="main" style={{ maxWidth: '1200px', margin: '0 auto' }}>
// //           <Routes>
// //             <Route path="/projects" element={<ProjectList />} />
// //             <Route path="/projects/:id" element={<ProjectView />} />
// //             <Route path="/kanban/:name" element={<KanbanBoard />} />
// //             <Route path="/backlog/:id" element={<Backlog />} />
// //             <Route path="/issues/new" element={<IssueCreate />} />
// //             <Route path="/issues/:id" element={<IssueDetails />} />
// //             <Route path="/assets" element={<Assets />} />
// //             <Route path="/timeline" element={<Timeline />} />
// //             <Route path="/users" element={<Users />} />
// //             <Route path="/notifications" element={<Notifications />} />
// //             <Route path="/for-you" element={<ForYou />} />
// //             <Route path="*" element={<Navigate to="/for-you" replace />} />
// //           </Routes>
// //         </main>
// //       </div>
// //     </div>
// //   );
// // }








// // import React, { useState, useEffect } from 'react';
// // import { Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom';
// // import { AuthProvider, useAuth } from './context/AuthContext';
// // import { ProjectProvider, useProjects } from './context/ProjectContext';
 
// // import Login from './components/auth/Login';
// // import Users from './components/users/Users';
// // import ProjectList from './components/projects/ProjectList';
// // import ProjectView from './components/projects/ProjectView';
// // import KanbanBoard from './components/boards/KanbanBoard';
// // import Backlog from './components/backlog/Backlog';
// // import IssueDetails from './components/issues/IssueDetails';
// // import IssueCreate from './components/issues/IssueCreate';
// // import Assets from './components/assets/Assets';
// // import Timeline from './components/timeline/Timeline';
// // import ForYou from './components/dashboard/ForYou';
// // import Notifications from './components/notifications/Notifications';
// // import { FiMenu } from 'react-icons/fi';
 
// // // PrivateRoute: Only allows authenticated users
// // function PrivateRoute({ children }) {
// //   const { user } = useAuth();
// //   return user ? children : <Navigate to="/login" replace />;
// // }
 
// // export default function App() {
// //   return (
// //     <AuthProvider>
// //       <ProjectProvider>
// //         <Routes>
// //           <Route path="/" element={<AuthLanding />} />
// //           <Route path="/login" element={<LoginRedirectAfterAuth />} />
// //           <Route path="/*" element={
// //             <PrivateRoute>
// //               <Layout />
// //             </PrivateRoute>
// //           } />
// //         </Routes>
// //       </ProjectProvider>
// //     </AuthProvider>
// //   );
// // }
 
// // function AuthLanding() {
// //   const { user } = useAuth();
// //   if (!user) {
// //     return <Navigate to="/login" replace />;
// //   } else {
// //     return <Navigate to="/for-you" replace />;
// //   }
// // }
 
// // function LoginRedirectAfterAuth() {
// //   const { user } = useAuth();
// //   const navigate = useNavigate();
 
// //   useEffect(() => {
// //     if (user) {
// //       navigate("/for-you", { replace: true });
// //     }
// //   }, [user, navigate]);
 
// //   return <Login />;
// // }
 
// // function Layout() {
// //   const { user, logout } = useAuth();
// //   const { projects = [] } = useProjects();

// //   const [sidebarOpen, setSidebarOpen] = useState(true);
// //   const [currentProjectName, setCurrentProjectName] = useState(null);
 
// //   useEffect(() => {
// //     if (projects && projects.length > 0) {
// //       setCurrentProjectName(projects[0].name);
// //     } else {
// //       setCurrentProjectName(null);
// //     }
// //   }, [projects]);
 
// //   const toggleSidebar = () => setSidebarOpen(prev => !prev);
 
// //   const sidebarStyle = {
// //     width: sidebarOpen ? '240px' : '70px',
// //     transition: 'width 0.3s ease',
// //     backgroundColor: '#111827',
// //     color: '#fff',
// //     height: '100vh',
// //     padding: '16px 12px',
// //     boxSizing: 'border-box',
// //     display: 'flex',
// //     flexDirection: 'column',
// //     justifyContent: 'space-between',
// //     boxShadow: '2px 0 8px rgba(0,0,0,0.1)',
// //     position: 'fixed',
// //     left: 0,
// //     top: 0,
// //     zIndex: 1000
// //   };
 
// //   const navLinkStyle = {
// //     display: 'flex',
// //     alignItems: 'center',
// //     padding: '12px 16px',
// //     color: '#d1d5db',
// //     textDecoration: 'none',
// //     fontSize: '15px',
// //     margin: '4px 0',
// //     borderRadius: '8px',
// //     transition: 'all 0.2s ease',
// //     fontWeight: '500',
// //     gap: '12px'
// //   };
 
// //   const navLinkActiveStyle = {
// //     backgroundColor: '#374151',
// //     color: '#ffffff'
// //   };
 
// //   const contentStyle = {
// //     flex: 1,
// //     padding: '24px',
// //     backgroundColor: '#f9fafb',
// //     height: '100vh',
// //     overflowY: 'auto',
// //     marginLeft: sidebarOpen ? '240px' : '70px',
// //     transition: 'margin-left 0.3s ease'
// //   };
 
// //   const topbarStyle = {
// //     display: 'flex',
// //     justifyContent: 'space-between',
// //     alignItems: 'center',
// //     backgroundColor: '#ffffff',
// //     padding: '16px 24px',
// //     borderBottom: '1px solid #e5e7eb',
// //     boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
// //     margin: '-24px -24px 24px -24px'
// //   };
 
// //   const appShellStyle = {
// //     display: 'flex',
// //     fontFamily: 'Segoe UI, Roboto, sans-serif',
// //     fontSize: '14px',
// //     color: '#111827',
// //     minHeight: '100vh'
// //   };
 
// //   const menuButtonStyle = {
// //     background: 'none',
// //     border: 'none',
// //     color: '#9ca3af',
// //     cursor: 'pointer',
// //     padding: '8px',
// //     borderRadius: '6px',
// //     transition: 'background-color 0.2s ease'
// //   };
 
// //   const userInfoStyle = {
// //     fontSize: '14px',
// //     lineHeight: '1.4',
// //     padding: '16px',
// //     backgroundColor: '#1f2937',
// //     borderRadius: '8px',
// //     marginTop: '12px',
// //     border: '1px solid #374151'
// //   };
 
// //   const btnLinkStyle = {
// //     background: 'none',
// //     border: 'none',
// //     color: '#60a5fa',
// //     cursor: 'pointer',
// //     padding: '0',
// //     marginTop: '8px',
// //     fontSize: '13px',
// //     textDecoration: 'underline'
// //   };
 
// //   const logoStyle = {
// //     fontSize: '20px',
// //     fontWeight: 'bold',
// //     color: '#ffffff',
// //     marginBottom: '24px',
// //     padding: '0 8px'
// //   };
 
// //   const navSectionStyle = {
// //     marginBottom: '24px'
// //   };
 
// //   const navItems = [
// //     { path: '/for-you', label: 'For You', icon: '⭐' },
// //     { path: '/projects', label: 'Projects', icon: '📁' },
// //     { path: currentProjectName ? `/kanban/${currentProjectName}` : '/kanban/default', label: 'Boards', icon: '📊' },
// //     { path: '/assets', label: 'Assets', icon: '🖼️' },
// //     { path: '/timeline', label: 'Timeline', icon: '📅' },
// //     { path: '/users', label: 'Users', icon: '👥' },
// //   ];
 
// //   return (
// //     <div style={appShellStyle} role="application" aria-label="Ticketing application">
// //       <aside style={sidebarStyle} aria-label="Sidebar navigation">
// //         <div style={navSectionStyle}>
// //           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
// //             {sidebarOpen && <div style={logoStyle}>FLOW TRACK</div>}
// //             <button 
// //               style={menuButtonStyle} 
// //               onClick={toggleSidebar} 
// //               aria-label="Toggle sidebar"
// //               onMouseOver={(e) => e.target.style.backgroundColor = '#374151'}
// //               onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
// //             >
// //               <FiMenu size={20} />
// //             </button>
// //           </div>
          
// //           <nav role="navigation" aria-label="Main">
// //             {navItems.map(({ path, label, icon }) => (
// //               <NavLink
// //                 key={path}
// //                 to={path}
// //                 style={({ isActive }) =>
// //                   isActive
// //                     ? { ...navLinkStyle, ...navLinkActiveStyle }
// //                     : navLinkStyle
// //                 }
// //                 end
// //               >
// //                 <span style={{ fontSize: '18px' }}>{icon}</span>
// //                 {sidebarOpen && <span>{label}</span>}
// //               </NavLink>
// //             ))}
// //           </nav>
// //         </div>
        
// //         <div style={navSectionStyle}>
// //           {user ? (
// //             <div style={userInfoStyle} aria-label="User Profile">
// //               {sidebarOpen ? (
// //                 <>
// //                   <div style={{ fontWeight: '600', marginBottom: '4px' }}>{user.name || 'User'}</div>
// //                   <div style={{ color: '#9ca3af', fontSize: '13px', marginBottom: '8px' }}>{user.email || 'user@example.com'}</div>
// //                   <button 
// //                     style={btnLinkStyle} 
// //                     onClick={logout}
// //                     onMouseOver={(e) => e.target.style.color = '#93c5fd'}
// //                     onMouseOut={(e) => e.target.style.color = '#60a5fa'}
// //                   >
// //                     Sign out
// //                   </button>
// //                 </>
// //               ) : (
// //                 <div style={{ textAlign: 'center', color: '#9ca3af' }}>👤</div>
// //               )}
// //             </div>
// //           ) : (
// //             <NavLink to="/login" style={navLinkStyle}>
// //               <span style={{ fontSize: '18px' }}>🔐</span>
// //               {sidebarOpen && <span>Sign in</span>}
// //             </NavLink>
// //           )}
// //         </div>
// //       </aside>
      
// //       <div style={contentStyle}>
// //         <header style={topbarStyle} role="banner">
// //           <div>
// //             <h1 style={{ margin: 0, fontSize: '24px', fontWeight: '600', color: '#111827' }}>Flow Track</h1>
// //           </div>
// //           <div style={{ fontSize: '14px', color: '#6b7280' }}>Accessible demo • keyboard friendly</div>
// //         </header>
        
// //         <main id="main" tabIndex="-1" role="main" style={{ maxWidth: '1200px', margin: '0 auto' }}>
// //           <Routes>
// //             <Route path="/projects" element={<ProjectList />} />
// //             <Route path="/projects/:id" element={<ProjectView />} />
// //             <Route path="/kanban/:name" element={<KanbanBoard />} />
// //             <Route path="/backlog/:id" element={<Backlog />} />
// //             <Route path="/issues/new" element={<IssueCreate />} />
// //             <Route path="/issues/:id" element={<IssueDetails />} />
// //             <Route path="/assets" element={<Assets />} />
// //             <Route path="/timeline" element={<Timeline />} />
// //             <Route path="/users" element={<Users />} />
// //             <Route path="/notifications" element={<Notifications />} />
// //             <Route path="/for-you" element={<ForYou />} />
// //             <Route path="*" element={<Navigate to="/for-you" replace />} />
// //           </Routes>
// //         </main>
// //       </div>
// //     </div>
// //   );
// // }











// // import React, { useState, useEffect } from 'react';
// // import { Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom';
// // import { AuthProvider, useAuth } from './context/AuthContext';
// // import { ProjectProvider, useProjects } from './context/ProjectContext';
 
// // import Login from './components/auth/Login';
// // import Users from './components/users/Users';
// // import ProjectList from './components/projects/ProjectList';
// // import ProjectView from './components/projects/ProjectView';
// // import KanbanBoard from './components/boards/KanbanBoard';
// // import Backlog from './components/backlog/Backlog';
// // import IssueDetails from './components/issues/IssueDetails';
// // import IssueCreate from './components/issues/IssueCreate';
// // import Assets from './components/assets/Assets';
// // import Timeline from './components/timeline/Timeline';
// // import ForYou from './components/dashboard/ForYou';
// // import Notifications from './components/notifications/Notifications';
// // import { FiMenu } from 'react-icons/fi';
 
// // // PrivateRoute: Only allows authenticated users
// // function PrivateRoute({ children }) {
// //   const { user } = useAuth();
// //   return user ? children : <Navigate to="/login" replace />;
// // }
 
// // export default function App() {
// //   return (
// //     <AuthProvider>
// //       <ProjectProvider>
// //         <Routes>
// //           <Route path="/" element={<AuthLanding />} />
// //           <Route path="/login" element={<LoginRedirectAfterAuth />} />
// //           <Route path="/*" element={
// //             <PrivateRoute>
// //               <Layout />
// //             </PrivateRoute>
// //           } />
// //         </Routes>
// //       </ProjectProvider>
// //     </AuthProvider>
// //   );
// // }
 
// // function AuthLanding() {
// //   const { user } = useAuth();
// //   if (!user) {
// //     return <Navigate to="/login" replace />;
// //   } else {
// //     return <Navigate to="/for-you" replace />;
// //   }
// // }
 
// // function LoginRedirectAfterAuth() {
// //   const { user } = useAuth();
// //   const navigate = useNavigate();
 
// //   useEffect(() => {
// //     if (user) {
// //       navigate("/for-you", { replace: true });
// //     }
// //   }, [user, navigate]);
 
// //   return <Login />;
// // }
 
// // function Layout() {
// //   const { user, logout } = useAuth();
// //   const { projects = [] } = useProjects();

// //   const [sidebarOpen, setSidebarOpen] = useState(true);
// //   const [currentProjectName, setCurrentProjectName] = useState(null);
 
// //   useEffect(() => {
// //     if (projects && projects.length > 0) {
// //       setCurrentProjectName(projects[0].name);
// //     } else {
// //       setCurrentProjectName(null);
// //     }
// //   }, [projects]);
 
// //   const toggleSidebar = () => setSidebarOpen(prev => !prev);
 
// //   const sidebarStyle = {
// //     width: sidebarOpen ? '240px' : '70px',
// //     transition: 'width 0.3s ease',
// //     backgroundColor: '#459cf9ff',
// //     color: '#ffffff',
// //     height: '100vh',
// //     padding: '16px 12px',
// //     boxSizing: 'border-box',
// //     display: 'flex',
// //     flexDirection: 'column',
// //     justifyContent: 'space-between',
// //     boxShadow: '2px 0 8px rgba(0,0,0,0.1)',
// //     position: 'fixed',
// //     left: 0,
// //     top: 0,
// //     zIndex: 1000
// //   };
 
// //   const navLinkStyle = {
// //     display: 'flex',
// //     alignItems: 'center',
// //     padding: '12px 16px',
// //     color: '#d1d5db',
// //     textDecoration: 'none',
// //     fontSize: '15px',
// //     margin: '4px 0',
// //     borderRadius: '8px',
// //     transition: 'all 0.2s ease',
// //     fontWeight: '500',
// //     gap: '12px'
// //   };
 
// //   const navLinkActiveStyle = {
// //     backgroundColor: '#ffffff',
// //     color: '#374151'
// //   };
 
// //   const contentStyle = {
// //     flex: 1,
// //     padding: '24px',
// //     backgroundColor: '#f9fafb',
// //     height: '100vh',
// //     overflowY: 'auto',
// //     marginLeft: sidebarOpen ? '240px' : '70px',
// //     transition: 'margin-left 0.3s ease'
// //   };
 
// //   const topbarStyle = {
// //     display: 'flex',
// //     justifyContent: 'space-between',
// //     alignItems: 'center',
// //     backgroundColor: '#ffffff',
// //     padding: '16px 24px',
// //     borderBottom: '1px solid #e5e7eb',
// //     boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
// //     margin: '-24px -24px 24px -24px'
// //   };
 
// //   const appShellStyle = {
// //     display: 'flex',
// //     fontFamily: 'Segoe UI, Roboto, sans-serif',
// //     fontSize: '14px',
// //     color: '#111827',
// //     minHeight: '100vh'
// //   };
 
// //   const menuButtonStyle = {
// //     background: 'none',
// //     border: 'none',
// //     color: '#9ca3af',
// //     cursor: 'pointer',
// //     padding: '8px',
// //     borderRadius: '6px',
// //     transition: 'background-color 0.2s ease'
// //   };
 
// //   const userInfoStyle = {
// //     fontSize: '14px',
// //     lineHeight: '1.4',
// //     padding: '16px',
// //     backgroundColor: '#1f2937',
// //     borderRadius: '8px',
// //     marginTop: '12px',
// //     border: '1px solid #374151'
// //   };
 
// //   const btnLinkStyle = {
// //     background: 'none',
// //     border: 'none',
// //     color: '#60a5fa',
// //     cursor: 'pointer',
// //     padding: '0',
// //     marginTop: '8px',
// //     fontSize: '13px',
// //     textDecoration: 'underline'
// //   };
 
// //   const logoStyle = {
// //     fontSize: '20px',
// //     fontWeight: 'bold',
// //     color: '#ffffff',
// //     marginBottom: '24px',
// //     padding: '0 8px'
// //   };
 
// //   const navSectionStyle = {
// //     marginBottom: '24px'
// //   };
 
// //   const navItems = [
// //     { path: '/for-you', label: 'For You', icon: '⭐' },
// //     { path: '/projects', label: 'Projects', icon: '📁' },
// //     { path: currentProjectName ? `/kanban/${currentProjectName}` : '/kanban/default', label: 'Boards', icon: '📊' },
// //     { path: '/assets', label: 'Assets', icon: '🖼️' },
// //     { path: '/timeline', label: 'Timeline', icon: '📅' },
// //     { path: '/users', label: 'Users', icon: '👥' },
// //   ];
 
// //   return (
// //     <div style={appShellStyle} role="application" aria-label="Ticketing application">
// //       <aside style={sidebarStyle} aria-label="Sidebar navigation">
// //         <div style={navSectionStyle}>
// //           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
// //             {sidebarOpen && <div style={logoStyle}>FLOW TRACK</div>}
// //             <button 
// //               style={menuButtonStyle} 
// //               onClick={toggleSidebar} 
// //               aria-label="Toggle sidebar"
// //               onMouseOver={(e) => e.target.style.backgroundColor = '#374151'}
// //               onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
// //             >
// //               <FiMenu size={20} />
// //             </button>
// //           </div>
          
// //           <nav role="navigation" aria-label="Main">
// //             {navItems.map(({ path, label, icon }) => (
// //               <NavLink
// //                 key={path}
// //                 to={path}
// //                 style={({ isActive }) =>
// //                   isActive
// //                     ? { ...navLinkStyle, ...navLinkActiveStyle }
// //                     : navLinkStyle
// //                 }
// //                 end
// //               >
// //                 <span style={{ fontSize: '18px' }}>{icon}</span>
// //                 {sidebarOpen && <span>{label}</span>}
// //               </NavLink>
// //             ))}
// //           </nav>
// //         </div>
        
// //         <div style={navSectionStyle}>
// //           {user ? (
// //             <div style={userInfoStyle} aria-label="User Profile">
// //               {sidebarOpen ? (
// //                 <>
// //                   <div style={{ fontWeight: '600', marginBottom: '4px' }}>{user.name || 'User'}</div>
// //                   <div style={{ color: '#9ca3af', fontSize: '13px', marginBottom: '8px' }}>{user.email || 'user@example.com'}</div>
// //                   <button 
// //                     style={btnLinkStyle} 
// //                     onClick={logout}
// //                     onMouseOver={(e) => e.target.style.color = '#93c5fd'}
// //                     onMouseOut={(e) => e.target.style.color = '#60a5fa'}
// //                   >
// //                     Sign out
// //                   </button>
// //                 </>
// //               ) : (
// //                 <div style={{ textAlign: 'center', color: '#9ca3af' }}>👤</div>
// //               )}
// //             </div>
// //           ) : (
// //             <NavLink to="/login" style={navLinkStyle}>
// //               <span style={{ fontSize: '18px' }}>🔐</span>
// //               {sidebarOpen && <span>Sign in</span>}
// //             </NavLink>
// //           )}
// //         </div>
// //       </aside>
      
// //       <div style={contentStyle}>
// //         <header style={topbarStyle} role="banner">
// //           <div>
// //             <h1 style={{ margin: 0, fontSize: '24px', fontWeight: '600', color: '#111827' }}>Flow Track</h1>
// //           </div>
// //           <div style={{ fontSize: '14px', color: '#6b7280' }}>Accessible demo • keyboard friendly</div>
// //         </header>
        
// //         <main id="main" tabIndex="-1" role="main" style={{ maxWidth: '1200px', margin: '0 auto' }}>
// //           <Routes>
// //             <Route path="/projects" element={<ProjectList />} />
// //             <Route path="/projects/:id" element={<ProjectView />} />
// //             <Route path="/kanban/:name" element={<KanbanBoard />} />
// //             <Route path="/backlog/:id" element={<Backlog />} />
// //             <Route path="/issues/new" element={<IssueCreate />} />
// //             <Route path="/issues/:id" element={<IssueDetails />} />
// //             <Route path="/assets" element={<Assets />} />
// //             <Route path="/timeline" element={<Timeline />} />
// //             <Route path="/users" element={<Users />} />
// //             <Route path="/notifications" element={<Notifications />} />
// //             <Route path="/for-you" element={<ForYou />} />
// //             <Route path="*" element={<Navigate to="/for-you" replace />} />
// //           </Routes>
// //         </main>
// //       </div>
// //     </div>
// //   );
// // }










// // import React, { useState, useEffect } from 'react';
// // import { Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom';
// // import { AuthProvider, useAuth } from './context/AuthContext';
// // import { ProjectProvider, useProjects } from './context/ProjectContext';
 
// // import Login from './components/auth/Login';
// // import Users from './components/users/Users';
// // import ProjectList from './components/projects/ProjectList';
// // import ProjectView from './components/projects/ProjectView';
// // import KanbanBoard from './components/boards/KanbanBoard';
// // import Backlog from './components/backlog/Backlog';
// // import IssueDetails from './components/issues/IssueDetails';
// // import IssueCreate from './components/issues/IssueCreate';
// // import Assets from './components/assets/Assets';
// // import Timeline from './components/timeline/Timeline';
// // import ForYou from './components/dashboard/ForYou';
// // import Notifications from './components/notifications/Notifications';
// // // import { FiMenu } from 'react-icons/fi'; // Remove FiMenu
// // import { BsThreeDotsVertical } from 'react-icons/bs'; // Add BsThreeDotsVertical
 
// // // PrivateRoute: Only allows authenticated users
// // function PrivateRoute({ children }) {
// //   const { user } = useAuth();
// //   return user ? children : <Navigate to="/login" replace />;
// // }
 
// // export default function App() {
// //   return (
// //     <AuthProvider>
// //       <ProjectProvider>
// //         <Routes>
// //           <Route path="/" element={<AuthLanding />} />
// //           <Route path="/login" element={<LoginRedirectAfterAuth />} />
// //           <Route path="/*" element={
// //             <PrivateRoute>
// //               <Layout />
// //             </PrivateRoute>
// //           } />
// //         </Routes>
// //       </ProjectProvider>
// //     </AuthProvider>
// //   );
// // }
 
// // function AuthLanding() {
// //   const { user } = useAuth();
// //   if (!user) {
// //     return <Navigate to="/login" replace />;
// //   } else {
// //     return <Navigate to="/for-you" replace />;
// //   }
// // }
 
// // function LoginRedirectAfterAuth() {
// //   const { user } = useAuth();
// //   const navigate = useNavigate();
 
// //   useEffect(() => {
// //     if (user) {
// //       navigate("/for-you", { replace: true });
// //     }
// //   }, [user, navigate]);
 
// //   return <Login />;
// // }
 
// // function Layout() {
// //   const { user, logout } = useAuth();
// //   const { projects = [] } = useProjects();
 
// //   const [sidebarOpen, setSidebarOpen] = useState(true);
// //   const [currentProjectName, setCurrentProjectName] = useState(null);
 
// //   useEffect(() => {
// //     if (projects && projects.length > 0) {
// //       setCurrentProjectName(projects[0].name);
// //     } else {
// //       setCurrentProjectName(null);
// //     }
// //   }, [projects]);
 
// //   const toggleSidebar = () => setSidebarOpen(prev => !prev);
 
// //   const sidebarStyle = {
// //     width: sidebarOpen ? '240px' : '70px',
// //     transition: 'width 0.3s ease',
// //     backgroundColor: '#459cf9ff',
// //     color: '#ffffff',
// //     height: '100vh',
// //     padding: '16px 12px',
// //     boxSizing: 'border-box',
// //     display: 'flex',
// //     flexDirection: 'column',
// //     justifyContent: 'space-between',
// //     boxShadow: '2px 0 8px rgba(0,0,0,0.1)',
// //     position: 'fixed',
// //     left: 0,
// //     top: 0,
// //     zIndex: 1000
// //   };
 
// //   const navLinkStyle = {
// //     display: 'flex',
// //     alignItems: 'center',
// //     padding: '12px 16px',
// //     color: '#ffffff', // Changed for better contrast
// //     textDecoration: 'none',
// //     fontSize: '15px',
// //     margin: '4px 0',
// //     borderRadius: '8px',
// //     transition: 'all 0.2s ease',
// //     fontWeight: '500',
// //     gap: '12px'
// //   };
 
// //   const navLinkActiveStyle = {
// //     backgroundColor: '#ffffff',
// //     color: '#1f2937' // Changed for better contrast on active background
// //   };
 
// //   const contentStyle = {
// //     flex: 1,
// //     padding: '24px',
// //     backgroundColor: '#f9fafb',
// //     height: '100vh',
// //     overflowY: 'auto',
// //     marginLeft: sidebarOpen ? '240px' : '70px',
// //     transition: 'margin-left 0.3s ease'
// //   };
 
// //   const topbarStyle = {
// //     display: 'flex',
// //     justifyContent: 'space-between',
// //     alignItems: 'center',
// //     backgroundColor: '#ffffff',
// //     padding: '16px 24px',
// //     borderBottom: '1px solid #e5e7eb',
// //     boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
// //     margin: '-24px -24px 24px -24px'
// //   };
 
// //   const appShellStyle = {
// //     display: 'flex',
// //     fontFamily: 'Segoe UI, Roboto, sans-serif',
// //     fontSize: '14px',
// //     color: '#111827',
// //     minHeight: '100vh'
// //   };
 
// //   const menuButtonStyle = {
// //     background: 'none',
// //     border: 'none',
// //     color: '#ffffff', // Changed to white for better visibility
// //     cursor: 'pointer',
// //     padding: '8px',
// //     borderRadius: '6px',
// //     transition: 'background-color 0.2s ease'
// //   };
 
// //   const userInfoStyle = {
// //     fontSize: '14px',
// //     lineHeight: '1.4',
// //     padding: '16px',
// //     backgroundColor: '#1f2937',
// //     borderRadius: '8px',
// //     marginTop: '12px',
// //     border: '1px solid #374151'
// //   };
 
// //   const btnLinkStyle = {
// //     background: 'none',
// //     border: 'none',
// //     color: '#60a5fa',
// //     cursor: 'pointer',
// //     padding: '0',
// //     marginTop: '8px',
// //     fontSize: '13px',
// //     textDecoration: 'underline'
// //   };
 
// //   const logoStyle = {
// //     fontSize: '20px',
// //     fontWeight: 'bold',
// //     color: '#ffffff',
// //     marginBottom: '24px',
// //     padding: '0 8px'
// //   };
 
// //   const navSectionStyle = {
// //     marginBottom: '24px'
// //   };
 
// //   const navItems = [
// //     { path: '/for-you', label: 'For You', icon: '⭐' },
// //     { path: '/projects', label: 'Projects', icon: '📁' },
// //     { path: currentProjectName ? `/kanban/${currentProjectName}` : '/kanban/default', label: 'Boards', icon: '📊' },
// //     { path: '/assets', label: 'Assets', icon: '🖼️' },
// //     { path: '/timeline', label: 'Timeline', icon: '📅' },
// //     { path: '/users', label: 'Users', icon: '👥' },
// //   ];
 
// //   return (
// //     <div style={appShellStyle} role="application" aria-label="Ticketing application">
// //       <aside style={sidebarStyle} aria-label="Sidebar navigation">
// //         <div style={navSectionStyle}>
// //           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
// //             {sidebarOpen && <div style={logoStyle}>FLOW TRACK</div>}
// //             <button 
// //               style={menuButtonStyle} 
// //               onClick={toggleSidebar} 
// //               aria-label="Toggle sidebar"
// //               onMouseOver={(e) => e.target.style.backgroundColor = '#374151'}
// //               onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
// //             >
// //               {/* Replaced FiMenu with BsThreeDotsVertical */}
// //               <BsThreeDotsVertical size={20} /> 
// //             </button>
// //           </div>
          
// //           <nav role="navigation" aria-label="Main">
// //             {navItems.map(({ path, label, icon }) => (
// //               <NavLink
// //                 key={path}
// //                 to={path}
// //                 style={({ isActive }) =>
// //                   isActive
// //                     ? { ...navLinkStyle, ...navLinkActiveStyle }
// //                     : navLinkStyle
// //                 }
// //                 end
// //               >
// //                 <span style={{ fontSize: '18px' }}>{icon}</span>
// //                 {sidebarOpen && <span>{label}</span>}
// //               </NavLink>
// //             ))}
// //           </nav>
// //         </div>
        
// //         <div style={navSectionStyle}>
// //           {user ? (
// //             <div style={userInfoStyle} aria-label="User Profile">
// //               {sidebarOpen ? (
// //                 <>
// //                   <div style={{ fontWeight: '600', marginBottom: '4px' }}>{user.name || 'User'}</div>
// //                   <div style={{ color: '#9ca3af', fontSize: '13px', marginBottom: '8px' }}>{user.email || 'user@example.com'}</div>
// //                   <button 
// //                     style={btnLinkStyle} 
// //                     onClick={logout}
// //                     onMouseOver={(e) => e.target.style.color = '#93c5fd'}
// //                     onMouseOut={(e) => e.target.style.color = '#60a5fa'}
// //                   >
// //                     Sign out
// //                   </button>
// //                 </>
// //               ) : (
// //                 <div style={{ textAlign: 'center', color: '#9ca3af' }}>👤</div>
// //               )}
// //             </div>
// //           ) : (
// //             <NavLink to="/login" style={navLinkStyle}>
// //               <span style={{ fontSize: '18px' }}>🔐</span>
// //               {sidebarOpen && <span>Sign in</span>}
// //             </NavLink>
// //           )}
// //         </div>
// //       </aside>
      
// //       <div style={contentStyle}>
// //         <header style={topbarStyle} role="banner">
// //           <div>
// //             <h1 style={{ margin: 0, fontSize: '24px', fontWeight: '600', color: '#111827' }}>Flow Track</h1>
// //           </div>
// //           <div style={{ fontSize: '14px', color: '#6b7280' }}>Accessible demo • keyboard friendly</div>
// //         </header>
        
// //         <main id="main" tabIndex="-1" role="main" style={{ maxWidth: '1200px', margin: '0 auto' }}>
// //           <Routes>
// //             <Route path="/projects" element={<ProjectList />} />
// //             <Route path="/projects/:id" element={<ProjectView />} />
// //             <Route path="/kanban/:name" element={<KanbanBoard />} />
// //             <Route path="/backlog/:id" element={<Backlog />} />
// //             <Route path="/issues/new" element={<IssueCreate />} />
// //             <Route path="/issues/:id" element={<IssueDetails />} />
// //             <Route path="/assets" element={<Assets />} />
// //             <Route path="/timeline" element={<Timeline />} />
// //             <Route path="/users" element={<Users />} />
// //             <Route path="/notifications" element={<Notifications />} />
// //             <Route path="/for-you" element={<ForYou />} />
// //             <Route path="*" element={<Navigate to="/for-you" replace />} />
// //           </Routes>
// //         </main>
// //       </div>
// //     </div>
// //   );
// // }








// // import React, { useState, useEffect } from 'react';
// // import { Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom';
// // import { AuthProvider, useAuth } from './context/AuthContext';
// // import { ProjectProvider, useProjects } from './context/ProjectContext';
 
// // import Login from './components/auth/Login';
// // import Users from './components/users/Users';
// // import ProjectList from './components/projects/ProjectList';
// // import ProjectView from './components/projects/ProjectView';
// // import KanbanBoard from './components/boards/KanbanBoard';
// // import Backlog from './components/backlog/Backlog';
// // import IssueDetails from './components/issues/IssueDetails';
// // import IssueCreate from './components/issues/IssueCreate';
// // import Assets from './components/assets/Assets';
// // import Timeline from './components/timeline/Timeline';
// // import ForYou from './components/dashboard/ForYou';
// // import Notifications from './components/notifications/Notifications';
// // import { FiMenu } from 'react-icons/fi'; // Reverted to FiMenu
// // // import { BsThreeDotsVertical } from 'react-icons/bs'; // Remove BsThreeDotsVertical
 
// // // PrivateRoute: Only allows authenticated users
// // function PrivateRoute({ children }) {
// //   const { user } = useAuth();
// //   return user ? children : <Navigate to="/login" replace />;
// // }
 
// // export default function App() {
// //   return (
// //     <AuthProvider>
// //       <ProjectProvider>
// //         <Routes>
// //           <Route path="/" element={<AuthLanding />} />
// //           <Route path="/login" element={<LoginRedirectAfterAuth />} />
// //           <Route path="/*" element={
// //             <PrivateRoute>
// //               <Layout />
// //             </PrivateRoute>
// //           } />
// //         </Routes>
// //       </ProjectProvider>
// //     </AuthProvider>
// //   );
// // }
 
// // function AuthLanding() {
// //   const { user } = useAuth();
// //   if (!user) {
// //     return <Navigate to="/login" replace />;
// //   } else {
// //     return <Navigate to="/for-you" replace />;
// //   }
// // }
 
// // function LoginRedirectAfterAuth() {
// //   const { user } = useAuth();
// //   const navigate = useNavigate();
 
// //   useEffect(() => {
// //     if (user) {
// //       navigate("/for-you", { replace: true });
// //     }
// //   }, [user, navigate]);
 
// //   return <Login />;
// // }
 
// // function Layout() {
// //   const { user, logout } = useAuth();
// //   const { projects = [] } = useProjects();
 
// //   const [sidebarOpen, setSidebarOpen] = useState(true);
// //   const [currentProjectName, setCurrentProjectName] = useState(null);
 
// //   useEffect(() => {
// //     if (projects && projects.length > 0) {
// //       setCurrentProjectName(projects[0].name);
// //     } else {
// //       setCurrentProjectName(null);
// //     }
// //   }, [projects]);
 
// //   const toggleSidebar = () => setSidebarOpen(prev => !prev);
 
// //   const sidebarStyle = {
// //     width: sidebarOpen ? '240px' : '70px',
// //     transition: 'width 0.3s ease',
// //     backgroundColor: '#459cf9ff',
// //     color: '#ffffff',
// //     height: '100vh',
// //     padding: '16px 12px',
// //     boxSizing: 'border-box',
// //     display: 'flex',
// //     flexDirection: 'column',
// //     justifyContent: 'space-between',
// //     boxShadow: '2px 0 8px rgba(0,0,0,0.1)',
// //     position: 'fixed',
// //     left: 0,
// //     top: 0,
// //     zIndex: 1000
// //   };
 
// //   const navLinkStyle = {
// //     display: 'flex',
// //     alignItems: 'center',
// //     padding: '12px 16px',
// //     color: '#ffffff', // White for better contrast on blue
// //     textDecoration: 'none',
// //     fontSize: '15px',
// //     margin: '4px 0',
// //     borderRadius: '8px',
// //     transition: 'all 0.2s ease',
// //     fontWeight: '500',
// //     gap: '12px'
// //   };
 
// //   const navLinkActiveStyle = {
// //     backgroundColor: '#ffffff',
// //     color: '#1f2937' // Dark grey for contrast on white active background
// //   };
 
// //   const contentStyle = {
// //     flex: 1,
// //     padding: '24px',
// //     backgroundColor: '#f9fafb',
// //     height: '100vh',
// //     overflowY: 'auto',
// //     marginLeft: sidebarOpen ? '240px' : '70px',
// //     transition: 'margin-left 0.3s ease'
// //   };
 
// //   const topbarStyle = {
// //     display: 'flex',
// //     justifyContent: 'space-between',
// //     alignItems: 'center',
// //     backgroundColor: '#ffffff',
// //     padding: '16px 24px',
// //     borderBottom: '1px solid #e5e7eb',
// //     boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
// //     margin: '-24px -24px 24px -24px'
// //   };
 
// //   const appShellStyle = {
// //     display: 'flex',
// //     fontFamily: 'Segoe UI, Roboto, sans-serif',
// //     fontSize: '14px',
// //     color: '#111827',
// //     minHeight: '100vh'
// //   };
 
// //   const menuButtonStyle = {
// //     background: 'none',
// //     border: 'none',
// //     color: '#ffffff', // White for visibility on blue sidebar
// //     cursor: 'pointer',
// //     padding: '8px',
// //     borderRadius: '6px',
// //     transition: 'background-color 0.2s ease'
// //   };
 
// //   const userInfoStyle = {
// //     fontSize: '14px',
// //     lineHeight: '1.4',
// //     padding: '16px',
// //     backgroundColor: '#ffffff', // Changed to white
// //     borderRadius: '8px',
// //     marginTop: '12px',
// //     border: '1px solid #e5e7eb', // Lighter border for white background
// //     color: '#374151' // Darker text for white background
// //   };
 
// //   const btnLinkStyle = {
// //     background: 'none',
// //     border: 'none',
// //     color: '#60a5fa', // Blue link color
// //     cursor: 'pointer',
// //     padding: '0',
// //     marginTop: '8px',
// //     fontSize: '13px',
// //     textDecoration: 'underline'
// //   };
 
// //   const logoStyle = {
// //     fontSize: '20px',
// //     fontWeight: 'bold',
// //     color: '#ffffff',
// //     marginBottom: '24px',
// //     padding: '0 8px'
// //   };
 
// //   const navSectionStyle = {
// //     marginBottom: '24px'
// //   };
 
// //   const navItems = [
// //     { path: '/for-you', label: 'For You', icon: '⭐' },
// //     { path: '/projects', label: 'Projects', icon: '📁' },
// //     { path: currentProjectName ? `/kanban/${currentProjectName}` : '/kanban/default', label: 'Boards', icon: '📊' },
// //     { path: '/assets', label: 'Assets', icon: '🖼️' },
// //     { path: '/timeline', label: 'Timeline', icon: '📅' },
// //     { path: '/users', label: 'Users', icon: '👥' },
// //   ];
 
// //   return (
// //     <div style={appShellStyle} role="application" aria-label="Ticketing application">
// //       <aside style={sidebarStyle} aria-label="Sidebar navigation">
// //         <div style={navSectionStyle}>
// //           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
// //             {sidebarOpen && <div style={logoStyle}>FLOW TRACK</div>}
// //             <button 
// //               style={menuButtonStyle} 
// //               onClick={toggleSidebar} 
// //               aria-label="Toggle sidebar"
// //               onMouseOver={(e) => e.target.style.backgroundColor = '#374151'}
// //               onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
// //             >
// //               <FiMenu size={20} /> {/* FiMenu icon */}
// //             </button>
// //           </div>
          
// //           <nav role="navigation" aria-label="Main">
// //             {navItems.map(({ path, label, icon }) => (
// //               <NavLink
// //                 key={path}
// //                 to={path}
// //                 style={({ isActive }) =>
// //                   isActive
// //                     ? { ...navLinkStyle, ...navLinkActiveStyle }
// //                     : navLinkStyle
// //                 }
// //                 end
// //               >
// //                 <span style={{ fontSize: '18px' }}>{icon}</span>
// //                 {sidebarOpen && <span>{label}</span>}
// //               </NavLink>
// //             ))}
// //           </nav>
// //         </div>
        
// //         <div style={navSectionStyle}>
// //           {user ? (
// //             <div style={userInfoStyle} aria-label="User Profile">
// //               {sidebarOpen ? (
// //                 <>
// //                   <div style={{ fontWeight: '600', marginBottom: '4px' }}>{user.name || 'User'}</div>
// //                   <div style={{ color: '#6b7280', fontSize: '13px', marginBottom: '8px' }}>{user.email || 'user@example.com'}</div> {/* Adjusted color for white background */}
// //                   <button 
// //                     style={{ ...btnLinkStyle, color: '#4f46e5' }} // Darker blue for sign out button on white background
// //                     onClick={logout}
// //                     onMouseOver={(e) => e.target.style.color = '#6366f1'}
// //                     onMouseOut={(e) => e.target.style.color = '#4f46e5'}
// //                   >
// //                     Sign out
// //                   </button>
// //                 </>
// //               ) : (
// //                 <div style={{ textAlign: 'center', color: '#374151' }}>👤</div> // Darker icon for white background (collapsed)
// //               )}
// //             </div>
// //           ) : (
// //             <NavLink to="/login" style={navLinkStyle}>
// //               <span style={{ fontSize: '18px' }}>🔐</span>
// //               {sidebarOpen && <span>Sign in</span>}
// //             </NavLink>
// //           )}
// //         </div>
// //       </aside>
      
// //       <div style={contentStyle}>
// //         <header style={topbarStyle} role="banner">
// //           <div>
// //             <h1 style={{ margin: 0, fontSize: '24px', fontWeight: '600', color: '#111827' }}>Flow Track</h1>
// //           </div>
// //           <div style={{ fontSize: '14px', color: '#6b7280' }}>Accessible demo • keyboard friendly</div>
// //         </header>
        
// //         <main id="main" tabIndex="-1" role="main" style={{ maxWidth: '1200px', margin: '0 auto' }}>
// //           <Routes>
// //             <Route path="/projects" element={<ProjectList />} />
// //             <Route path="/projects/:id" element={<ProjectView />} />
// //             <Route path="/kanban/:name" element={<KanbanBoard />} />
// //             <Route path="/backlog/:id" element={<Backlog />} />
// //             <Route path="/issues/new" element={<IssueCreate />} />
// //             <Route path="/issues/:id" element={<IssueDetails />} />
// //             <Route path="/assets" element={<Assets />} />
// //             <Route path="/timeline" element={<Timeline />} />
// //             <Route path="/users" element={<Users />} />
// //             <Route path="/notifications" element={<Notifications />} />
// //             <Route path="/for-you" element={<ForYou />} />
// //             <Route path="*" element={<Navigate to="/for-you" replace />} />
// //           </Routes>
// //         </main>
// //       </div>
// //     </div>
// //   );
// // }










// // import React, { useState, useEffect } from 'react';
// // import { Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom';
// // import { AuthProvider, useAuth } from './context/AuthContext';
// // import { ProjectProvider, useProjects } from './context/ProjectContext';
 
// // import Login from './components/auth/Login';
// // import Registration from './components/auth/Registration'; // Import the new Registration component
// // import Users from './components/users/Users';
// // import ProjectList from './components/projects/ProjectList';
// // import ProjectView from './components/projects/ProjectView';
// // import KanbanBoard from './components/boards/KanbanBoard';
// // import Backlog from './components/backlog/Backlog';
// // import IssueDetails from './components/issues/IssueDetails';
// // import IssueCreate from './components/issues/IssueCreate';
// // import Assets from './components/assets/Assets';
// // import Timeline from './components/timeline/Timeline';
// // import ForYou from './components/dashboard/ForYou';
// // import Notifications from './components/notifications/Notifications';
// // import { FiMenu } from 'react-icons/fi';
 
// // // PrivateRoute: Only allows authenticated users
// // function PrivateRoute({ children }) {
// //   const { user } = useAuth();
// //   return user ? children : <Navigate to="/login" replace />;
// // }
 
// // export default function App() {
// //   return (
// //     <AuthProvider>
// //       <ProjectProvider>
// //         <Routes>
// //           <Route path="/" element={<AuthLanding />} />
// //           <Route path="/login" element={<LoginRedirectAfterAuth />} />
// //           <Route path="/register" element={<Registration />} /> {/* Add the registration route */}
// //           <Route path="/*" element={
// //             <PrivateRoute>
// //               <Layout />
// //             </PrivateRoute>
// //           } />
// //         </Routes>
// //       </ProjectProvider>
// //     </AuthProvider>
// //   );
// // }
 
// // function AuthLanding() {
// //   const { user } = useAuth();
// //   if (!user) {
// //     return <Navigate to="/login" replace />;
// //   } else {
// //     return <Navigate to="/for-you" replace />;
// //   }
// // }
 
// // function LoginRedirectAfterAuth() {
// //   const { user } = useAuth();
// //   const navigate = useNavigate();
 
// //   useEffect(() => {
// //     if (user) {
// //       navigate("/for-you", { replace: true });
// //     }
// //   }, [user, navigate]);
 
// //   // If the user is not logged in, render the Login component
// //   // The Login component itself will handle navigation to /register
// //   return <Login />;
// // }
 
// // function Layout() {
// //   const { user, logout } = useAuth();
// //   const { projects = [] } = useProjects();
 
// //   const [sidebarOpen, setSidebarOpen] = useState(true);
// //   const [currentProjectName, setCurrentProjectName] = useState(null);
 
// //   useEffect(() => {
// //     if (projects && projects.length > 0) {
// //       setCurrentProjectName(projects[0].name);
// //     } else {
// //       setCurrentProjectName(null);
// //     }
// //   }, [projects]);
 
// //   const toggleSidebar = () => setSidebarOpen(prev => !prev);
 
// //   const sidebarStyle = {
// //     width: sidebarOpen ? '240px' : '70px',
// //     transition: 'width 0.3s ease',
// //     backgroundColor: '#459cf9ff',
// //     color: '#ffffff',
// //     height: '100vh',
// //     padding: '16px 12px',
// //     boxSizing: 'border-box',
// //     display: 'flex',
// //     flexDirection: 'column',
// //     justifyContent: 'space-between',
// //     boxShadow: '2px 0 8px rgba(0,0,0,0.1)',
// //     position: 'fixed',
// //     left: 0,
// //     top: 0,
// //     zIndex: 1000
// //   };
 
// //   const navLinkStyle = {
// //     display: 'flex',
// //     alignItems: 'center',
// //     padding: '12px 16px',
// //     color: '#ffffff', // White for better contrast on blue
// //     textDecoration: 'none',
// //     fontSize: '15px',
// //     margin: '4px 0',
// //     borderRadius: '8px',
// //     transition: 'all 0.2s ease',
// //     fontWeight: '500',
// //     gap: '12px'
// //   };
 
// //   const navLinkActiveStyle = {
// //     backgroundColor: '#ffffff',
// //     color: '#1f2937' // Dark grey for contrast on white active background
// //   };
 
// //   const contentStyle = {
// //     flex: 1,
// //     padding: '24px',
// //     backgroundColor: '#f9fafb',
// //     height: '100vh',
// //     overflowY: 'auto',
// //     marginLeft: sidebarOpen ? '240px' : '70px',
// //     transition: 'margin-left 0.3s ease'
// //   };
 
// //   const topbarStyle = {
// //     display: 'flex',
// //     justifyContent: 'space-between',
// //     alignItems: 'center',
// //     backgroundColor: '#ffffff',
// //     padding: '16px 24px',
// //     borderBottom: '1px solid #e5e7eb',
// //     boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
// //     margin: '-24px -24px 24px -24px'
// //   };
 
// //   const appShellStyle = {
// //     display: 'flex',
// //     fontFamily: 'Segoe UI, Roboto, sans-serif',
// //     fontSize: '14px',
// //     color: '#111827',
// //     minHeight: '100vh'
// //   };
 
// //   const menuButtonStyle = {
// //     background: 'none',
// //     border: 'none',
// //     color: '#ffffff', // White for visibility on blue sidebar
// //     cursor: 'pointer',
// //     padding: '8px',
// //     borderRadius: '6px',
// //     transition: 'background-color 0.2s ease'
// //   };
 
// //   const userInfoStyle = {
// //     fontSize: '14px',
// //     lineHeight: '1.4',
// //     padding: '16px',
// //     backgroundColor: '#ffffff', // Changed to white
// //     borderRadius: '8px',
// //     marginTop: '12px',
// //     border: '1px solid #e5e7eb', // Lighter border for white background
// //     color: '#374151' // Darker text for white background
// //   };
 
// //   const btnLinkStyle = {
// //     background: 'none',
// //     border: 'none',
// //     color: '#60a5fa', // Blue link color
// //     cursor: 'pointer',
// //     padding: '0',
// //     marginTop: '8px',
// //     fontSize: '13px',
// //     textDecoration: 'underline'
// //   };
 
// //   const logoStyle = {
// //     fontSize: '20px',
// //     fontWeight: 'bold',
// //     color: '#ffffff',
// //     marginBottom: '24px',
// //     padding: '0 8px'
// //   };
 
// //   const navSectionStyle = {
// //     marginBottom: '24px'
// //   };
 
// //   const navItems = [
// //     { path: '/for-you', label: 'For You', icon: '⭐' },
// //     { path: '/projects', label: 'Projects', icon: '📁' },
// //     { path: currentProjectName ? `/kanban/${currentProjectName}` : '/kanban/default', label: 'Boards', icon: '📊' },
// //     { path: '/assets', label: 'Assets', icon: '🖼️' },
// //     { path: '/timeline', label: 'Timeline', icon: '📅' },
// //     { path: '/users', label: 'Users', icon: '👥' },
// //   ];
 
// //   return (
// //     <div style={appShellStyle} role="application" aria-label="Ticketing application">
// //       <aside style={sidebarStyle} aria-label="Sidebar navigation">
// //         <div style={navSectionStyle}>
// //           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
// //             {sidebarOpen && <div style={logoStyle}>FLOW TRACK</div>}
// //             <button 
// //               style={menuButtonStyle} 
// //               onClick={toggleSidebar} 
// //               aria-label="Toggle sidebar"
// //               onMouseOver={(e) => e.target.style.backgroundColor = '#374151'}
// //               onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
// //             >
// //               <FiMenu size={20} /> {/* FiMenu icon */}
// //             </button>
// //           </div>
          
// //           <nav role="navigation" aria-label="Main">
// //             {navItems.map(({ path, label, icon }) => (
// //               <NavLink
// //                 key={path}
// //                 to={path}
// //                 style={({ isActive }) =>
// //                   isActive
// //                     ? { ...navLinkStyle, ...navLinkActiveStyle }
// //                     : navLinkStyle
// //                 }
// //                 end
// //               >
// //                 <span style={{ fontSize: '18px' }}>{icon}</span>
// //                 {sidebarOpen && <span>{label}</span>}
// //               </NavLink>
// //             ))}
// //           </nav>
// //         </div>
        
// //         <div style={navSectionStyle}>
// //           {user ? (
// //             <div style={userInfoStyle} aria-label="User Profile">
// //               {sidebarOpen ? (
// //                 <>
// //                   <div style={{ fontWeight: '600', marginBottom: '4px' }}>{user.name || 'User'}</div>
// //                   <div style={{ color: '#6b7280', fontSize: '13px', marginBottom: '8px' }}>{user.email || 'user@example.com'}</div> {/* Adjusted color for white background */}
// //                   <button 
// //                     style={{ ...btnLinkStyle, color: '#4f46e5' }} // Darker blue for sign out button on white background
// //                     onClick={logout}
// //                     onMouseOver={(e) => e.target.style.color = '#6366f1'}
// //                     onMouseOut={(e) => e.target.style.color = '#4f46e5'}
// //                   >
// //                     Sign out
// //                   </button>
// //                 </>
// //               ) : (
// //                 <div style={{ textAlign: 'center', color: '#374151' }}>👤</div> // Darker icon for white background (collapsed)
// //               )}
// //             </div>
// //           ) : (
// //             // Since we have a dedicated /register route, we can guide users there
// //             // or keep the sign-in link if they can also sign in from sidebar directly
// //             <NavLink to="/login" style={navLinkStyle}>
// //               <span style={{ fontSize: '18px' }}>🔐</span>
// //               {sidebarOpen && <span>Sign in</span>}
// //             </NavLink>
// //           )}
// //         </div>
// //       </aside>
      
// //       <div style={contentStyle}>
// //         <header style={topbarStyle} role="banner">
// //           <div>
// //             <h1 style={{ margin: 0, fontSize: '24px', fontWeight: '600', color: '#111827' }}>Flow Track</h1>
// //           </div>
// //           <div style={{ fontSize: '14px', color: '#6b7280' }}>Accessible demo • keyboard friendly</div>
// //         </header>
        
// //         <main id="main" tabIndex="-1" role="main" style={{ maxWidth: '1200px', margin: '0 auto' }}>
// //           <Routes>
// //             <Route path="/projects" element={<ProjectList />} />
// //             <Route path="/projects/:id" element={<ProjectView />} />
// //             <Route path="/kanban/:name" element={<KanbanBoard />} />
// //             <Route path="/backlog/:id" element={<Backlog />} />
// //             <Route path="/issues/new" element={<IssueCreate />} />
// //             <Route path="/issues/:id" element={<IssueDetails />} />
// //             <Route path="/assets" element={<Assets />} />
// //             <Route path="/timeline" element={<Timeline />} />
// //             <Route path="/users" element={<Users />} />
// //             <Route path="/notifications" element={<Notifications />} />
// //             <Route path="/for-you" element={<ForYou />} />
// //             <Route path="*" element={<Navigate to="/for-you" replace />} />
// //           </Routes>
// //         </main>
// //       </div>
// //     </div>
// //   );
// // }











// // import React, { useState, useEffect } from 'react';
// // import { Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom';
// // import { AuthProvider, useAuth } from './context/AuthContext';
// // import { ProjectProvider, useProjects } from './context/ProjectContext';

// // import Login from './components/auth/Login';
// // import Registration from './components/auth/Registration'; // Import the Registration component
// // import Users from './components/users/Users';
// // import ProjectList from './components/projects/ProjectList';
// // import ProjectView from './components/projects/ProjectView';
// // import KanbanBoard from './components/boards/KanbanBoard';
// // import Backlog from './components/backlog/Backlog';
// // import IssueDetails from './components/issues/IssueDetails';
// // import IssueCreate from './components/issues/IssueCreate';
// // import Assets from './components/assets/Assets';
// // import Timeline from './components/timeline/Timeline';
// // import ForYou from './components/dashboard/ForYou';
// // import Notifications from './components/notifications/Notifications';
// // import { FiMenu } from 'react-icons/fi';

// // // Function to handle the initial redirect based on first visit
// // function InitialRouteHandler() {
// //   const [isFirstVisit, setIsFirstVisit] = useState(null); // null means loading/checking
// //   const navigate = useNavigate();

// //   useEffect(() => {
// //     const hasVisitedBefore = localStorage.getItem('hasVisitedFlowTrack');
// //     if (!hasVisitedBefore) {
// //       setIsFirstVisit(true);
// //       localStorage.setItem('hasVisitedFlowTrack', 'true'); // Mark as visited
// //     } else {
// //       setIsFirstVisit(false);
// //     }
// //   }, []);

// //   if (isFirstVisit === null) {
// //     return <div>Loading...</div>; // Or a spinner, waiting for localStorage check
// //   }

// //   return isFirstVisit ? <Navigate to="/register" replace /> : <Navigate to="/login" replace />;
// // }


// // // PrivateRoute: Only allows authenticated users
// // function PrivateRoute({ children }) {
// //   const { user } = useAuth();
// //   return user ? children : <Navigate to="/login" replace />;
// // }

// // export default function App() {
// //   return (
// //     <AuthProvider>
// //       <ProjectProvider>
// //         <Routes>
// //           {/* Use the InitialRouteHandler for the root path */}
// //           <Route path="/" element={<InitialRouteHandler />} />
// //           <Route path="/login" element={<LoginRedirectAfterAuth />} />
// //           <Route path="/register" element={<Registration />} /> {/* Registration page */}
// //           <Route path="/*" element={
// //             <PrivateRoute>
// //               <Layout />
// //             </PrivateRoute>
// //           } />
// //         </Routes>
// //       </ProjectProvider>
// //     </AuthProvider>
// //   );
// // }

// // function LoginRedirectAfterAuth() {
// //   const { user } = useAuth();
// //   const navigate = useNavigate();

// //   useEffect(() => {
// //     if (user) {
// //       navigate("/for-you", { replace: true });
// //     }
// //   }, [user, navigate]);

// //   return <Login />;
// // }

// // function Layout() {
// //   const { user, logout } = useAuth();
// //   const { projects = [] } = useProjects();

// //   const [sidebarOpen, setSidebarOpen] = useState(true);
// //   const [currentProjectName, setCurrentProjectName] = useState(null);

// //   useEffect(() => {
// //     if (projects && projects.length > 0) {
// //       setCurrentProjectName(projects[0].name);
// //     } else {
// //       setCurrentProjectName(null);
// //     }
// //   }, [projects]);

// //   const toggleSidebar = () => setSidebarOpen(prev => !prev);

// //   const sidebarStyle = {
// //     width: sidebarOpen ? '240px' : '70px',
// //     transition: 'width 0.3s ease',
// //     backgroundColor: '#459cf9ff',
// //     color: '#ffffff',
// //     height: '100vh',
// //     padding: '16px 12px',
// //     boxSizing: 'border-box',
// //     display: 'flex',
// //     flexDirection: 'column',
// //     justifyContent: 'space-between',
// //     boxShadow: '2px 0 8px rgba(0,0,0,0.1)',
// //     position: 'fixed',
// //     left: 0,
// //     top: 0,
// //     zIndex: 1000
// //   };

// //   const navLinkStyle = {
// //     display: 'flex',
// //     alignItems: 'center',
// //     padding: '12px 16px',
// //     color: '#ffffff',
// //     textDecoration: 'none',
// //     fontSize: '15px',
// //     margin: '4px 0',
// //     borderRadius: '8px',
// //     transition: 'all 0.2s ease',
// //     fontWeight: '500',
// //     gap: '12px'
// //   };

// //   const navLinkActiveStyle = {
// //     backgroundColor: '#ffffff',
// //     color: '#1f2937'
// //   };

// //   const contentStyle = {
// //     flex: 1,
// //     padding: '24px',
// //     backgroundColor: '#f9fafb',
// //     height: '100vh',
// //     overflowY: 'auto',
// //     marginLeft: sidebarOpen ? '240px' : '70px',
// //     transition: 'margin-left 0.3s ease'
// //   };

// //   const topbarStyle = {
// //     display: 'flex',
// //     justifyContent: 'space-between',
// //     alignItems: 'center',
// //     backgroundColor: '#ffffff',
// //     padding: '16px 24px',
// //     borderBottom: '1px solid #e5e7eb',
// //     boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
// //     margin: '-24px -24px 24px -24px'
// //   };

// //   const appShellStyle = {
// //     display: 'flex',
// //     fontFamily: 'Segoe UI, Roboto, sans-serif',
// //     fontSize: '14px',
// //     color: '#111827',
// //     minHeight: '100vh'
// //   };

// //   const menuButtonStyle = {
// //     background: 'none',
// //     border: 'none',
// //     color: '#ffffff',
// //     cursor: 'pointer',
// //     padding: '8px',
// //     borderRadius: '6px',
// //     transition: 'background-color 0.2s ease'
// //   };

// //   const userInfoStyle = {
// //     fontSize: '14px',
// //     lineHeight: '1.4',
// //     padding: '16px',
// //     backgroundColor: '#ffffff',
// //     borderRadius: '8px',
// //     marginTop: '12px',
// //     border: '1px solid #e5e7eb',
// //     color: '#374151'
// //   };

// //   const btnLinkStyle = {
// //     background: 'none',
// //     border: 'none',
// //     color: '#60a5fa',
// //     cursor: 'pointer',
// //     padding: '0',
// //     marginTop: '8px',
// //     fontSize: '13px',
// //     textDecoration: 'underline'
// //   };

// //   const logoStyle = {
// //     fontSize: '20px',
// //     fontWeight: 'bold',
// //     color: '#ffffff',
// //     marginBottom: '24px',
// //     padding: '0 8px'
// //   };

// //   const navSectionStyle = {
// //     marginBottom: '24px'
// //   };

// //   const navItems = [
// //     { path: '/for-you', label: 'For You', icon: '⭐' },
// //     { path: '/projects', label: 'Projects', icon: '📁' },
// //     { path: currentProjectName ? `/kanban/${currentProjectName}` : '/kanban/default', label: 'Boards', icon: '📊' },
// //     { path: '/assets', label: 'Assets', icon: '🖼️' },
// //     { path: '/timeline', label: 'Timeline', icon: '📅' },
// //     { path: '/users', label: 'Users', icon: '👥' },
// //   ];

// //   return (
// //     <div style={appShellStyle} role="application" aria-label="Ticketing application">
// //       <aside style={sidebarStyle} aria-label="Sidebar navigation">
// //         <div style={navSectionStyle}>
// //           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
// //             {sidebarOpen && <div style={logoStyle}>FLOW TRACK</div>}
// //             <button
// //               style={menuButtonStyle}
// //               onClick={toggleSidebar}
// //               aria-label="Toggle sidebar"
// //               onMouseOver={(e) => e.target.style.backgroundColor = '#374151'}
// //               onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
// //             >
// //               <FiMenu size={20} />
// //             </button>
// //           </div>

// //           <nav role="navigation" aria-label="Main">
// //             {navItems.map(({ path, label, icon }) => (
// //               <NavLink
// //                 key={path}
// //                 to={path}
// //                 style={({ isActive }) =>
// //                   isActive
// //                     ? { ...navLinkStyle, ...navLinkActiveStyle }
// //                     : navLinkStyle
// //                 }
// //                 end
// //               >
// //                 <span style={{ fontSize: '18px' }}>{icon}</span>
// //                 {sidebarOpen && <span>{label}</span>}
// //               </NavLink>
// //             ))}
// //           </nav>
// //         </div>

// //         <div style={navSectionStyle}>
// //           {user ? (
// //             <div style={userInfoStyle} aria-label="User Profile">
// //               {sidebarOpen ? (
// //                 <>
// //                   <div style={{ fontWeight: '600', marginBottom: '4px' }}>{user.name || 'User'}</div>
// //                   <div style={{ color: '#6b7280', fontSize: '13px', marginBottom: '8px' }}>{user.email || 'user@example.com'}</div>
// //                   <button
// //                     style={{ ...btnLinkStyle, color: '#4f46e5' }}
// //                     onClick={logout}
// //                     onMouseOver={(e) => e.target.style.color = '#6366f1'}
// //                     onMouseOut={(e) => e.target.style.color = '#4f46e5'}
// //                   >
// //                     Sign out
// //                   </button>
// //                 </>
// //               ) : (
// //                 <div style={{ textAlign: 'center', color: '#374151' }}>👤</div>
// //               )}
// //             </div>
// //           ) : (
// //             <NavLink to="/login" style={navLinkStyle}>
// //               <span style={{ fontSize: '18px' }}>🔐</span>
// //               {sidebarOpen && <span>Sign in</span>}
// //             </NavLink>
// //           )}
// //         </div>
// //       </aside>

// //       <div style={contentStyle}>
// //         <header style={topbarStyle} role="banner">
// //           <div>
// //             <h1 style={{ margin: 0, fontSize: '24px', fontWeight: '600', color: '#111827' }}>Flow Track</h1>
// //           </div>
// //           <div style={{ fontSize: '14px', color: '#6b7280' }}>Accessible demo • keyboard friendly</div>
// //         </header>

// //         <main id="main" tabIndex="-1" role="main" style={{ maxWidth: '1200px', margin: '0 auto' }}>
// //           <Routes>
// //             <Route path="/projects" element={<ProjectList />} />
// //             <Route path="/projects/:id" element={<ProjectView />} />
// //             <Route path="/kanban/:name" element={<KanbanBoard />} />
// //             <Route path="/backlog/:id" element={<Backlog />} />
// //             <Route path="/issues/new" element={<IssueCreate />} />
// //             <Route path="/issues/:id" element={<IssueDetails />} />
// //             <Route path="/assets" element={<Assets />} />
// //             <Route path="/timeline" element={<Timeline />} />
// //             <Route path="/users" element={<Users />} />
// //             <Route path="/notifications" element={<Notifications />} />
// //             <Route path="/for-you" element={<ForYou />} />
// //             <Route path="*" element={<Navigate to="/for-you" replace />} />
// //           </Routes>
// //         </main>
// //       </div>
// //     </div>
// //   );
// // }










// // import React, { useState, useEffect } from 'react';
// // import { Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom';
// // import { AuthProvider, useAuth } from './context/AuthContext';
// // import { ProjectProvider, useProjects } from './context/ProjectContext';

// // import Login from './components/auth/Login';
// // import Registration from './components/auth/Registration'; // Import the Registration component
// // import Users from './components/users/Users';
// // import ProjectList from './components/projects/ProjectList';
// // import ProjectView from './components/projects/ProjectView';
// // import KanbanBoard from './components/boards/KanbanBoard';
// // import Backlog from './components/backlog/Backlog';
// // import IssueDetails from './components/issues/IssueDetails';
// // import IssueCreate from './components/issues/IssueCreate';
// // import Assets from './components/assets/Assets';
// // import Timeline from './components/timeline/Timeline';
// // import ForYou from './components/dashboard/ForYou';
// // import Notifications from './components/notifications/Notifications';
// // import { FiMenu } from 'react-icons/fi';

// // // Function to handle the initial redirect based on first visit
// // function InitialRouteHandler() {
// //   const [redirectPath, setRedirectPath] = useState(null); // null means loading/checking
// //   const navigate = useNavigate();

// //   useEffect(() => {
// //     const hasVisitedBefore = localStorage.getItem('hasVisitedFlowTrack');
// //     if (!hasVisitedBefore) {
// //       setRedirectPath("/register");
// //       localStorage.setItem('hasVisitedFlowTrack', 'true'); // Mark as visited after determining path
// //     } else {
// //       setRedirectPath("/login");
// //     }
// //   }, []);

// //   if (redirectPath === null) {
// //     // Optionally render a loading spinner or message while determining the path
// //     return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '24px', color: '#666' }}>Loading...</div>;
// //   }

// //   return <Navigate to={redirectPath} replace />;
// // }


// // // PrivateRoute: Only allows authenticated users
// // function PrivateRoute({ children }) {
// //   const { user } = useAuth();
// //   return user ? children : <Navigate to="/login" replace />;
// // }

// // export default function App() {
// //   return (
// //     <AuthProvider>
// //       <ProjectProvider>
// //         <Routes>
// //           {/* Use the InitialRouteHandler for the root path */}
// //           <Route path="/" element={<InitialRouteHandler />} />
// //           <Route path="/login" element={<LoginRedirectAfterAuth />} />
// //           <Route path="/register" element={<Registration />} /> {/* Registration page */}
// //           <Route path="/*" element={
// //             <PrivateRoute>
// //               <Layout />
// //             </PrivateRoute>
// //           } />
// //         </Routes>
// //       </ProjectProvider>
// //     </AuthProvider>
// //   );
// // }

// // function LoginRedirectAfterAuth() {
// //   const { user } = useAuth();
// //   const navigate = useNavigate();

// //   useEffect(() => {
// //     if (user) {
// //       navigate("/for-you", { replace: true });
// //     }
// //   }, [user, navigate]);

// //   return <Login />;
// // }

// // function Layout() {
// //   const { user, logout } = useAuth();
// //   const { projects = [] } = useProjects();

// //   const [sidebarOpen, setSidebarOpen] = useState(true);
// //   const [currentProjectName, setCurrentProjectName] = useState(null);

// //   useEffect(() => {
// //     if (projects && projects.length > 0) {
// //       setCurrentProjectName(projects[0].name);
// //     } else {
// //       setCurrentProjectName(null);
// //     }
// //   }, [projects]);

// //   const toggleSidebar = () => setSidebarOpen(prev => !prev);

// //   const sidebarStyle = {
// //     width: sidebarOpen ? '240px' : '70px',
// //     transition: 'width 0.3s ease',
// //     backgroundColor: '#459cf9ff',
// //     color: '#ffffff',
// //     height: '100vh',
// //     padding: '16px 12px',
// //     boxSizing: 'border-box',
// //     display: 'flex',
// //     flexDirection: 'column',
// //     justifyContent: 'space-between',
// //     boxShadow: '2px 0 8px rgba(0,0,0,0.1)',
// //     position: 'fixed',
// //     left: 0,
// //     top: 0,
// //     zIndex: 1000
// //   };

// //   const navLinkStyle = {
// //     display: 'flex',
// //     alignItems: 'center',
// //     padding: '12px 16px',
// //     color: '#ffffff',
// //     textDecoration: 'none',
// //     fontSize: '15px',
// //     margin: '4px 0',
// //     borderRadius: '8px',
// //     transition: 'all 0.2s ease',
// //     fontWeight: '500',
// //     gap: '12px'
// //   };

// //   const navLinkActiveStyle = {
// //     backgroundColor: '#ffffff',
// //     color: '#1f2937'
// //   };

// //   const contentStyle = {
// //     flex: 1,
// //     padding: '24px',
// //     backgroundColor: '#f9fafb',
// //     height: '100vh',
// //     overflowY: 'auto',
// //     marginLeft: sidebarOpen ? '240px' : '70px',
// //     transition: 'margin-left 0.3s ease'
// //   };

// //   const topbarStyle = {
// //     display: 'flex',
// //     justifyContent: 'space-between',
// //     alignItems: 'center',
// //     backgroundColor: '#ffffff',
// //     padding: '16px 24px',
// //     borderBottom: '1px solid #e5e7eb',
// //     boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
// //     margin: '-24px -24px 24px -24px'
// //   };

// //   const appShellStyle = {
// //     display: 'flex',
// //     fontFamily: 'Segoe UI, Roboto, sans-serif',
// //     fontSize: '14px',
// //     color: '#111827',
// //     minHeight: '100vh'
// //   };

// //   const menuButtonStyle = {
// //     background: 'none',
// //     border: 'none',
// //     color: '#ffffff',
// //     cursor: 'pointer',
// //     padding: '8px',
// //     borderRadius: '6px',
// //     transition: 'background-color 0.2s ease'
// //   };

// //   const userInfoStyle = {
// //     fontSize: '14px',
// //     lineHeight: '1.4',
// //     padding: '16px',
// //     backgroundColor: '#ffffff',
// //     borderRadius: '8px',
// //     marginTop: '12px',
// //     border: '1px solid #e5e7eb',
// //     color: '#374151'
// //   };

// //   const btnLinkStyle = {
// //     background: 'none',
// //     border: 'none',
// //     color: '#60a5fa',
// //     cursor: 'pointer',
// //     padding: '0',
// //     marginTop: '8px',
// //     fontSize: '13px',
// //     textDecoration: 'underline'
// //   };

// //   const logoStyle = {
// //     fontSize: '20px',
// //     fontWeight: 'bold',
// //     color: '#ffffff',
// //     marginBottom: '24px',
// //     padding: '0 8px'
// //   };

// //   const navSectionStyle = {
// //     marginBottom: '24px'
// //   };

// //   const navItems = [
// //     { path: '/for-you', label: 'For You', icon: '⭐' },
// //     { path: '/projects', label: 'Projects', icon: '📁' },
// //     { path: currentProjectName ? `/kanban/${currentProjectName}` : '/kanban/default', label: 'Boards', icon: '📊' },
// //     { path: '/assets', label: 'Assets', icon: '🖼️' },
// //     { path: '/timeline', label: 'Timeline', icon: '📅' },
// //     { path: '/users', label: 'Users', icon: '👥' },
// //   ];

// //   return (
// //     <div style={appShellStyle} role="application" aria-label="Ticketing application">
// //       <aside style={sidebarStyle} aria-label="Sidebar navigation">
// //         <div style={navSectionStyle}>
// //           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
// //             {sidebarOpen && <div style={logoStyle}>FLOW TRACK</div>}
// //             <button
// //               style={menuButtonStyle}
// //               onClick={toggleSidebar}
// //               aria-label="Toggle sidebar"
// //               onMouseOver={(e) => e.target.style.backgroundColor = '#374151'}
// //               onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
// //             >
// //               <FiMenu size={20} />
// //             </button>
// //           </div>

// //           <nav role="navigation" aria-label="Main">
// //             {navItems.map(({ path, label, icon }) => (
// //               <NavLink
// //                 key={path}
// //                 to={path}
// //                 style={({ isActive }) =>
// //                   isActive
// //                     ? { ...navLinkStyle, ...navLinkActiveStyle }
// //                     : navLinkStyle
// //                 }
// //                 end
// //               >
// //                 <span style={{ fontSize: '18px' }}>{icon}</span>
// //                 {sidebarOpen && <span>{label}</span>}
// //               </NavLink>
// //             ))}
// //           </nav>
// //         </div>

// //         <div style={navSectionStyle}>
// //           {user ? (
// //             <div style={userInfoStyle} aria-label="User Profile">
// //               {sidebarOpen ? (
// //                 <>
// //                   <div style={{ fontWeight: '600', marginBottom: '4px' }}>{user.name || 'User'}</div>
// //                   <div style={{ color: '#6b7280', fontSize: '13px', marginBottom: '8px' }}>{user.email || 'user@example.com'}</div>
// //                   <button
// //                     style={{ ...btnLinkStyle, color: '#4f46e5' }}
// //                     onClick={logout}
// //                     onMouseOver={(e) => e.target.style.color = '#6366f1'}
// //                     onMouseOut={(e) => e.target.style.color = '#4f46e5'}
// //                   >
// //                     Sign out
// //                   </button>
// //                 </>
// //               ) : (
// //                 <div style={{ textAlign: 'center', color: '#374151' }}>👤</div>
// //               )}
// //             </div>
// //           ) : (
// //             <NavLink to="/login" style={navLinkStyle}>
// //               <span style={{ fontSize: '18px' }}>🔐</span>
// //               {sidebarOpen && <span>Sign in</span>}
// //             </NavLink>
// //           )}
// //         </div>
// //       </aside>

// //       <div style={contentStyle}>
// //         <header style={topbarStyle} role="banner">
// //           <div>
// //             <h1 style={{ margin: 0, fontSize: '24px', fontWeight: '600', color: '#111827' }}>Flow Track</h1>
// //           </div>
// //           <div style={{ fontSize: '14px', color: '#6b7280' }}>Accessible demo • keyboard friendly</div>
// //         </header>

// //         <main id="main" tabIndex="-1" role="main" style={{ maxWidth: '1200px', margin: '0 auto' }}>
// //           <Routes>
// //             <Route path="/projects" element={<ProjectList />} />
// //             <Route path="/projects/:id" element={<ProjectView />} />
// //             <Route path="/kanban/:name" element={<KanbanBoard />} />
// //             <Route path="/backlog/:id" element={<Backlog />} />
// //             <Route path="/issues/new" element={<IssueCreate />} />
// //             <Route path="/issues/:id" element={<IssueDetails />} />
// //             <Route path="/assets" element={<Assets />} />
// //             <Route path="/timeline" element={<Timeline />} />
// //             <Route path="/users" element={<Users />} />
// //             <Route path="/notifications" element={<Notifications />} />
// //             <Route path="/for-you" element={<ForYou />} />
// //             <Route path="*" element={<Navigate to="/for-you" replace />} />
// //           </Routes>
// //         </main>
// //       </div>
// //     </div>
// //   );
// // }








// import React, { useState, useEffect } from 'react';
// import { Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom';
// import { AuthProvider, useAuth } from './context/AuthContext';
// import { ProjectProvider, useProjects } from './context/ProjectContext';

// import Login from './components/auth/Login';
// import Registration from './components/auth/Registration'; // Import the Registration component
// import Users from './components/users/Users';
// import ProjectList from './components/projects/ProjectList';
// import ProjectView from './components/projects/ProjectView';
// import KanbanBoard from './components/boards/KanbanBoard';
// import Backlog from './components/backlog/Backlog';
// import IssueDetails from './components/issues/IssueDetails';
// import IssueCreate from './components/issues/IssueCreate';
// import Assets from './components/assets/Assets';
// import Timeline from './components/timeline/Timeline';
// import ForYou from './components/dashboard/ForYou';
// import Notifications from './components/notifications/Notifications';
// import { FiMenu } from 'react-icons/fi';

// // Component to handle the initial redirect
// function InitialNavigation() {
//   const navigate = useNavigate();

//   useEffect(() => {
//     const hasVisitedBefore = localStorage.getItem('hasVisitedFlowTrack');
//     if (!hasVisitedBefore) {
//       localStorage.setItem('hasVisitedFlowTrack', 'true');
//       navigate("/register", { replace: true });
//     } else {
//       navigate("/login", { replace: true });
//     }
//   }, [navigate]);

//   // Render nothing or a loading spinner while redirecting
//   return (
//     <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '24px', color: '#666' }}>
//       Loading...
//     </div>
//   );
// }

// // PrivateRoute: Only allows authenticated users
// function PrivateRoute({ children }) {
//   const { user, loading } = useAuth(); // Assume useAuth provides a loading state
//   if (loading) {
//     return (
//       <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '24px', color: '#666' }}>
//         Loading user...
//       </div>
//     );
//   }
//   return user ? children : <Navigate to="/login" replace />;
// }

// export default function App() {
//   return (
//     <AuthProvider>
//       <ProjectProvider>
//         <Routes>
//           {/*
//             The root path will first check for authentication/visited status.
//             If not authenticated or not visited, it will redirect to /register or /login.
//             If authenticated, it will redirect to /for-you.
//           */}
//           <Route path="/" element={<AuthAndVisitedRedirect />} />

//           {/* Login page */}
//           <Route path="/login" element={<Login />} />
//           {/* Registration page */}
//           <Route path="/register" element={<Registration />} />

//           {/* All other routes are private */}
//           <Route path="/*" element={
//             <PrivateRoute>
//               <Layout />
//             </PrivateRoute>
//           } />
//         </Routes>
//       </ProjectProvider>
//     </AuthProvider>
//   );
// }

// // A new component to handle the complex initial redirect logic
// function AuthAndVisitedRedirect() {
//   const { user, loading } = useAuth();
//   const navigate = useNavigate();
//   const [initialCheckComplete, setInitialCheckComplete] = useState(false);

//   useEffect(() => {
//     if (!loading) { // Wait until auth context has finished loading the user
//       const hasVisitedBefore = localStorage.getItem('hasVisitedFlowTrack');

//       if (user) {
//         // User is logged in, redirect to dashboard
//         navigate("/for-you", { replace: true });
//       } else {
//         // User is not logged in
//         if (!hasVisitedBefore) {
//           // First visit, redirect to registration
//           localStorage.setItem('hasVisitedFlowTrack', 'true');
//           navigate("/register", { replace: true });
//         } else {
//           // Not first visit, redirect to login
//           navigate("/login", { replace: true });
//         }
//       }
//       setInitialCheckComplete(true);
//     }
//   }, [user, loading, navigate]);

//   if (!initialCheckComplete || loading) {
//     return (
//       <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '24px', color: '#666' }}>
//         Loading...
//       </div>
//     );
//   }

//   // Should ideally never reach here if the logic above is sound,
//   // but as a fallback, we can redirect to login.
//   return <Navigate to="/login" replace />;
// }


// function Layout() {
//   const { user, logout } = useAuth();
//   // Ensure projects has a default empty array to avoid issues if context isn't ready
//   const { projects = [] } = useProjects();

//   const [sidebarOpen, setSidebarOpen] = useState(true);
//   const [currentProjectName, setCurrentProjectName] = useState(null);

//   useEffect(() => {
//     if (projects && projects.length > 0) {
//       setCurrentProjectName(projects[0].name);
//     } else {
//       setCurrentProjectName(null);
//     }
//   }, [projects]);

//   const toggleSidebar = () => setSidebarOpen(prev => !prev);

//   const sidebarStyle = {
//     width: sidebarOpen ? '240px' : '70px',
//     transition: 'width 0.3s ease',
//     backgroundColor: '#459cf9ff',
//     color: '#ffffff',
//     height: '100vh',
//     padding: '16px 12px',
//     boxSizing: 'border-box',
//     display: 'flex',
//     flexDirection: 'column',
//     justifyContent: 'space-between',
//     boxShadow: '2px 0 8px rgba(0,0,0,0.1)',
//     position: 'fixed',
//     left: 0,
//     top: 0,
//     zIndex: 1000
//   };

//   const navLinkBaseStyle = { // Base style for NavLink
//     display: 'flex',
//     alignItems: 'center',
//     padding: '12px 16px',
//     color: '#ffffff',
//     textDecoration: 'none',
//     fontSize: '15px',
//     margin: '4px 0',
//     borderRadius: '8px',
//     transition: 'all 0.2s ease',
//     fontWeight: '500',
//     gap: '12px'
//   };

//   const navLinkActiveStyle = { // Style for active NavLink
//     backgroundColor: '#ffffff',
//     color: '#1f2937'
//   };

//   const contentStyle = {
//     flex: 1,
//     padding: '24px',
//     backgroundColor: '#f9fafb',
//     height: '100vh',
//     overflowY: 'auto',
//     marginLeft: sidebarOpen ? '240px' : '70px',
//     transition: 'margin-left 0.3s ease'
//   };

//   const topbarStyle = {
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     backgroundColor: '#ffffff',
//     padding: '16px 24px',
//     borderBottom: '1px solid #e5e7eb',
//     boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
//     margin: '-24px -24px 24px -24px'
//   };

//   const appShellStyle = {
//     display: 'flex',
//     fontFamily: 'Segoe UI, Roboto, sans-serif',
//     fontSize: '14px',
//     color: '#111827',
//     minHeight: '100vh'
//   };

//   const menuButtonStyle = {
//     background: 'none',
//     border: 'none',
//     color: '#ffffff',
//     cursor: 'pointer',
//     padding: '8px',
//     borderRadius: '6px',
//     transition: 'background-color 0.2s ease'
//   };

//   const userInfoStyle = {
//     fontSize: '14px',
//     lineHeight: '1.4',
//     padding: '16px',
//     backgroundColor: '#ffffff',
//     borderRadius: '8px',
//     marginTop: '12px',
//     border: '1px solid #e5e7eb',
//     color: '#374151'
//   };

//   const btnLinkStyle = {
//     background: 'none',
//     border: 'none',
//     color: '#60a5fa',
//     cursor: 'pointer',
//     padding: '0',
//     marginTop: '8px',
//     fontSize: '13px',
//     textDecoration: 'underline'
//   };

//   const logoStyle = {
//     fontSize: '20px',
//     fontWeight: 'bold',
//     color: '#ffffff',
//     marginBottom: '24px',
//     padding: '0 8px'
//   };

//   const navSectionStyle = {
//     marginBottom: '24px'
//   };

//   const navItems = [
//     { path: '/for-you', label: 'For You', icon: '⭐' },
//     { path: '/projects', label: 'Projects', icon: '📁' },
//     // Ensure currentProjectName is defined before using it in the path
//     { path: currentProjectName ? `/kanban/${currentProjectName}` : '/kanban/default', label: 'Boards', icon: '📊' },
//     { path: '/assets', label: 'Assets', icon: '🖼️' },
//     { path: '/timeline', label: 'Timeline', icon: '📅' },
//     { path: '/users', label: 'Users', icon: '👥' },
//   ];

//   return (
//     <div style={appShellStyle} role="application" aria-label="Ticketing application">
//       <aside style={sidebarStyle} aria-label="Sidebar navigation">
//         <div style={navSectionStyle}>
//           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
//             {sidebarOpen && <div style={logoStyle}>FLOW TRACK</div>}
//             <button
//               style={menuButtonStyle}
//               onClick={toggleSidebar}
//               aria-label="Toggle sidebar"
//               onMouseOver={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.2)'} // More subtle hover
//               onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
//             >
//               <FiMenu size={20} />
//             </button>
//           </div>

//           <nav role="navigation" aria-label="Main">
//             {navItems.map(({ path, label, icon }) => (
//               <NavLink
//                 key={path}
//                 to={path}
//                 style={({ isActive }) =>
//                   isActive
//                     ? { ...navLinkBaseStyle, ...navLinkActiveStyle }
//                     : navLinkBaseStyle
//                 }
//                 end
//               >
//                 <span style={{ fontSize: '18px' }}>{icon}</span>
//                 {sidebarOpen && <span>{label}</span>}
//               </NavLink>
//             ))}
//           </nav>
//         </div>

//         <div style={navSectionStyle}>
//           {user ? (
//             <div style={userInfoStyle} aria-label="User Profile">
//               {sidebarOpen ? (
//                 <>
//                   <div style={{ fontWeight: '600', marginBottom: '4px' }}>{user.name || 'User'}</div>
//                   <div style={{ color: '#6b7280', fontSize: '13px', marginBottom: '8px' }}>{user.email || 'user@example.com'}</div>
//                   <button
//                     style={{ ...btnLinkStyle, color: '#4f46e5' }}
//                     onClick={logout}
//                     onMouseOver={(e) => e.target.style.color = '#6366f1'}
//                     onMouseOut={(e) => e.target.style.color = '#4f46e5'}
//                   >
//                     Sign out
//                   </button>
//                 </>
//               ) : (
//                 <div style={{ textAlign: 'center', color: '#374151' }}>👤</div>
//               )}
//             </div>
//           ) : (
//             <NavLink
//               to="/login"
//               style={({ isActive }) =>
//                 isActive
//                   ? { ...navLinkBaseStyle, ...navLinkActiveStyle }
//                   : navLinkBaseStyle
//               }
//             >
//               <span style={{ fontSize: '18px' }}>🔐</span>
//               {sidebarOpen && <span>Sign in</span>}
//             </NavLink>
//           )}
//         </div>
//       </aside>

//       <div style={contentStyle}>
//         <header style={topbarStyle} role="banner">
//           <div>
//             <h1 style={{ margin: 0, fontSize: '24px', fontWeight: '600', color: '#111827' }}>Flow Track</h1>
//           </div>
//           <div style={{ fontSize: '14px', color: '#6b7280' }}>Accessible demo • keyboard friendly</div>
//         </header>

//         <main id="main" tabIndex="-1" role="main" style={{ maxWidth: '1200px', margin: '0 auto' }}>
//           <Routes>
//             <Route path="/projects" element={<ProjectList />} />
//             <Route path="/projects/:id" element={<ProjectView />} />
//             <Route path="/kanban/:name" element={<KanbanBoard />} />
//             <Route path="/backlog/:id" element={<Backlog />} />
//             <Route path="/issues/new" element={<IssueCreate />} />
//             <Route path="/issues/:id" element={<IssueDetails />} />
//             <Route path="/assets" element={<Assets />} />
//             <Route path="/timeline" element={<Timeline />} />
//             <Route path="/users" element={<Users />} />
//             <Route path="/notifications" element={<Notifications />} />
//             <Route path="/for-you" element={<ForYou />} />
//             {/* Fallback for any unmatched private route, redirect to /for-you */}
//             <Route path="*" element={<Navigate to="/for-you" replace />} />
//           </Routes>
//         </main>
//       </div>
//     </div>
//   );
// }












// import React, { useState, useEffect } from 'react';
// import { Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom';
// import { AuthProvider, useAuth } from './context/AuthContext';
// import { ProjectProvider, useProjects } from './context/ProjectContext';

// import Login from './components/auth/Login';
// import Registration from './components/auth/Registration';
// import Users from './components/users/Users';
// import ProjectList from './components/projects/ProjectList';
// import ProjectView from './components/projects/ProjectView';
// import KanbanBoard from './components/boards/KanbanBoard';
// import Backlog from './components/backlog/Backlog';
// import IssueDetails from './components/issues/IssueDetails';
// import IssueCreate from './components/issues/IssueCreate';
// import Assets from './components/assets/Assets';
// import Timeline from './components/timeline/Timeline';
// import ForYou from './components/dashboard/ForYou';
// import Notifications from './components/notifications/Notifications';
// import { FiMenu } from 'react-icons/fi';

// // PrivateRoute: Only allows authenticated users
// function PrivateRoute({ children }) {
//   const { user, loading } = useAuth(); // Assume useAuth provides a loading state
//   if (loading) {
//     return (
//       <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '24px', color: '#666' }}>
//         Loading user...
//       </div>
//     );
//   }
//   return user ? children : <Navigate to="/login" replace />;
// }

// export default function App() {
//   return (
//     <AuthProvider>
//       <ProjectProvider>
//         <Routes>
//           {/*
//             When the user lands on the root path (http://localhost:3000/),
//             they will always see the Registration page first.
//             The Registration page itself will have a link to /login.
//             If a user is already authenticated, they will be redirected to /for-you.
//           */}
//           <Route path="/" element={<InitialAuthCheckAndRedirect />} />

//           {/* Explicit routes for Login and Registration */}
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Registration />} />

//           {/* All other routes are private, meaning they require authentication */}
//           <Route path="/*" element={
//             <PrivateRoute>
//               <Layout />
//             </PrivateRoute>
//           } />
//         </Routes>
//       </ProjectProvider>
//     </AuthProvider>
//   );
// }

// // This component handles the initial check for authentication
// // and redirects authenticated users away from / and /login/ /register to /for-you
// function InitialAuthCheckAndRedirect() {
//   const { user, loading } = useAuth();
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (!loading) {
//       if (user) {
//         // If user is logged in, redirect to the main dashboard
//         navigate("/for-you", { replace: true });
//       } else {
//         // If not logged in, ensure they are on the registration page initially
//         // This makes `/` always show registration if not logged in
//         navigate("/register", { replace: true });
//       }
//     }
//   }, [user, loading, navigate]);

//   // Render a loading state until the check is complete
//   if (loading) {
//     return (
//       <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '24px', color: '#666' }}>
//         Loading...
//       </div>
//     );
//   }

//   // If loading is false and user is null, it should have already navigated to /register.
//   // This return statement acts as a final fallback, though ideally not reached.
//   return null;
// }


// // Layout component remains unchanged as its logic is for authenticated users
// function Layout() {
//   const { user, logout } = useAuth();
//   const { projects = [] } = useProjects(); // Ensure default empty array

//   const [sidebarOpen, setSidebarOpen] = useState(true);
//   const [currentProjectName, setCurrentProjectName] = useState(null);

//   useEffect(() => {
//     if (projects && projects.length > 0) {
//       setCurrentProjectName(projects[0].name);
//     } else {
//       setCurrentProjectName(null);
//     }
//   }, [projects]);

//   const toggleSidebar = () => setSidebarOpen(prev => !prev);

//   const sidebarStyle = {
//     width: sidebarOpen ? '240px' : '70px',
//     transition: 'width 0.3s ease',
//     backgroundColor: '#459cf9ff',
//     color: '#ffffff',
//     height: '100vh',
//     padding: '16px 12px',
//     boxSizing: 'border-box',
//     display: 'flex',
//     flexDirection: 'column',
//     justifyContent: 'space-between',
//     boxShadow: '2px 0 8px rgba(0,0,0,0.1)',
//     position: 'fixed',
//     left: 0,
//     top: 0,
//     zIndex: 1000
//   };

//   const navLinkBaseStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     padding: '12px 16px',
//     color: '#ffffff',
//     textDecoration: 'none',
//     fontSize: '15px',
//     margin: '4px 0',
//     borderRadius: '8px',
//     transition: 'all 0.2s ease',
//     fontWeight: '500',
//     gap: '12px'
//   };

//   const navLinkActiveStyle = {
//     backgroundColor: '#ffffff',
//     color: '#1f2937'
//   };

//   const contentStyle = {
//     flex: 1,
//     padding: '24px',
//     backgroundColor: '#f9fafb',
//     height: '100vh',
//     overflowY: 'auto',
//     marginLeft: sidebarOpen ? '240px' : '70px',
//     transition: 'margin-left 0.3s ease'
//   };

//   const topbarStyle = {
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     backgroundColor: '#ffffff',
//     padding: '16px 24px',
//     borderBottom: '1px solid #e5e7eb',
//     boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
//     margin: '-24px -24px 24px -24px'
//   };

//   const appShellStyle = {
//     display: 'flex',
//     fontFamily: 'Segoe UI, Roboto, sans-serif',
//     fontSize: '14px',
//     color: '#111827',
//     minHeight: '100vh'
//   };

//   const menuButtonStyle = {
//     background: 'none',
//     border: 'none',
//     color: '#ffffff',
//     cursor: 'pointer',
//     padding: '8px',
//     borderRadius: '6px',
//     transition: 'background-color 0.2s ease'
//   };

//   const userInfoStyle = {
//     fontSize: '14px',
//     lineHeight: '1.4',
//     padding: '16px',
//     backgroundColor: '#ffffff',
//     borderRadius: '8px',
//     marginTop: '12px',
//     border: '1px solid #e5e7eb',
//     color: '#374151'
//   };

//   const btnLinkStyle = {
//     background: 'none',
//     border: 'none',
//     color: '#60a5fa',
//     cursor: 'pointer',
//     padding: '0',
//     marginTop: '8px',
//     fontSize: '13px',
//     textDecoration: 'underline'
//   };

//   const logoStyle = {
//     fontSize: '20px',
//     fontWeight: 'bold',
//     color: '#ffffff',
//     marginBottom: '24px',
//     padding: '0 8px'
//   };

//   const navSectionStyle = {
//     marginBottom: '24px'
//   };

//   const navItems = [
//     { path: '/for-you', label: 'For You', icon: '⭐' },
//     { path: '/projects', label: 'Projects', icon: '📁' },
//     { path: currentProjectName ? `/kanban/${currentProjectName}` : '/kanban/default', label: 'Boards', icon: '📊' },
//     { path: '/assets', label: 'Assets', icon: '🖼️' },
//     { path: '/timeline', label: 'Timeline', icon: '📅' },
//     { path: '/users', label: 'Users', icon: '👥' },
//   ];

//   return (
//     <div style={appShellStyle} role="application" aria-label="Ticketing application">
//       <aside style={sidebarStyle} aria-label="Sidebar navigation">
//         <div style={navSectionStyle}>
//           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
//             {sidebarOpen && <div style={logoStyle}>FLOW TRACK</div>}
//             <button
//               style={menuButtonStyle}
//               onClick={toggleSidebar}
//               aria-label="Toggle sidebar"
//               onMouseOver={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.2)'}
//               onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
//             >
//               <FiMenu size={20} />
//             </button>
//           </div>

//           <nav role="navigation" aria-label="Main">
//             {navItems.map(({ path, label, icon }) => (
//               <NavLink
//                 key={path}
//                 to={path}
//                 style={({ isActive }) =>
//                   isActive
//                     ? { ...navLinkBaseStyle, ...navLinkActiveStyle }
//                     : navLinkBaseStyle
//                 }
//                 end
//               >
//                 <span style={{ fontSize: '18px' }}>{icon}</span>
//                 {sidebarOpen && <span>{label}</span>}
//               </NavLink>
//             ))}
//           </nav>
//         </div>

//         <div style={navSectionStyle}>
//           {user ? (
//             <div style={userInfoStyle} aria-label="User Profile">
//               {sidebarOpen ? (
//                 <>
//                   <div style={{ fontWeight: '600', marginBottom: '4px' }}>{user.name || 'User'}</div>
//                   <div style={{ color: '#6b7280', fontSize: '13px', marginBottom: '8px' }}>{user.email || 'user@example.com'}</div>
//                   <button
//                     style={{ ...btnLinkStyle, color: '#4f46e5' }}
//                     onClick={logout}
//                     onMouseOver={(e) => e.target.style.color = '#6366f1'}
//                     onMouseOut={(e) => e.target.style.color = '#4f46e5'}
//                   >
//                     Sign out
//                   </button>
//                 </>
//               ) : (
//                 <div style={{ textAlign: 'center', color: '#374151' }}>👤</div>
//               )}
//             </div>
//           ) : (
//             <NavLink
//               to="/login"
//               style={({ isActive }) =>
//                 isActive
//                   ? { ...navLinkBaseStyle, ...navLinkActiveStyle }
//                   : navLinkBaseStyle
//               }
//             >
//               <span style={{ fontSize: '18px' }}>🔐</span>
//               {sidebarOpen && <span>Sign in</span>}
//             </NavLink>
//           )}
//         </div>
//       </aside>

//       <div style={contentStyle}>
//         <header style={topbarStyle} role="banner">
//           <div>
//             <h1 style={{ margin: 0, fontSize: '24px', fontWeight: '600', color: '#111827' }}>Flow Track</h1>
//           </div>
//           <div style={{ fontSize: '14px', color: '#6b7280' }}>Accessible demo • keyboard friendly</div>
//         </header>

//         <main id="main" tabIndex="-1" role="main" style={{ maxWidth: '1200px', margin: '0 auto' }}>
//           <Routes>
//             <Route path="/projects" element={<ProjectList />} />
//             <Route path="/projects/:id" element={<ProjectView />} />
//             <Route path="/kanban/:name" element={<KanbanBoard />} />
//             <Route path="/backlog/:id" element={<Backlog />} />
//             <Route path="/issues/new" element={<IssueCreate />} />
//             <Route path="/issues/:id" element={<IssueDetails />} />
//             <Route path="/assets" element={<Assets />} />
//             <Route path="/timeline" element={<Timeline />} />
//             <Route path="/users" element={<Users />} />
//             <Route path="/notifications" element={<Notifications />} />
//             <Route path="/for-you" element={<ForYou />} />
//             <Route path="*" element={<Navigate to="/for-you" replace />} />
//           </Routes>
//         </main>
//       </div>
//     </div>
//   );
// }
















// import React, { useState, useEffect } from 'react';
// import { Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom';
// import { AuthProvider, useAuth } from './context/AuthContext';
// import { ProjectProvider, useProjects } from './context/ProjectContext';

// // Import your components
// import Login from './components/auth/Login'; // <--- CORRECTED: Changed LoginPage to Login
// import Registration from './components/auth/Registration';
// import Users from './components/users/Users';
// import ProjectList from './components/projects/ProjectList';
// import ProjectView from './components/projects/ProjectView';
// import KanbanBoard from './components/boards/KanbanBoard';
// import Backlog from './components/backlog/Backlog';
// import IssueDetails from './components/issues/IssueDetails';
// import IssueCreate from './components/issues/IssueCreate';
// import Assets from './components/assets/Assets';
// import Timeline from './components/timeline/Timeline';
// import ForYou from './components/dashboard/ForYou';
// import Notifications from './components/notifications/Notifications';
// import { FiMenu } from 'react-icons/fi';

// // PrivateRoute: Only allows authenticated users
// function PrivateRoute({ children }) {
//   const { user, loading } = useAuth();
//   if (loading) {
//     return (
//       <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '24px', color: '#666' }}>
//         Loading user...
//       </div>
//     );
//   }
//   return user ? children : <Navigate to="/login" replace />;
// }

// export default function App() {
//   return (
//     <AuthProvider>
//       <ProjectProvider>
//         <Routes>
//           {/*
//             The root path `/` will now redirect to `/login` by default.
//             This ensures that the Login component is always the first page shown.
//           */}
//           <Route path="/" element={<InitialRootRedirect />} />

//           {/* Explicit routes for Login and Registration */}
//           <Route path="/login" element={<AuthPageWrapper component={Login} />} /> {/* <--- CORRECTED: Used Login component */}
//           <Route path="/register" element={<AuthPageWrapper component={Registration} />} />

//           {/* All other routes are private, meaning they require authentication */}
//           <Route path="/*" element={
//             <PrivateRoute>
//               <Layout />
//             </PrivateRoute>
//           } />
//         </Routes>
//       </ProjectProvider>
//     </AuthProvider>
//   );
// }

// // Handles initial redirect from root to login
// function InitialRootRedirect() {
//   const navigate = useNavigate();
//   useEffect(() => {
//     navigate("/login", { replace: true });
//   }, [navigate]);
//   return null;
// }

// // Wrapper to handle redirection for auth pages (Login/Register)
// // If a user is already authenticated, they should not see login/register pages.
// function AuthPageWrapper({ component: Component }) {
//   const { user, loading } = useAuth();
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (!loading && user) {
//       // If user is logged in, redirect to the main dashboard
//       navigate("/for-you", { replace: true });
//     }
//   }, [user, loading, navigate]);

//   if (loading) {
//     return (
//       <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '24px', color: '#666' }}>
//         Loading authentication...
//       </div>
//     );
//   }

//   // Only render the component if the user is NOT authenticated
//   return user ? null : <Component />;
// }

// // Layout component remains unchanged as its logic is for authenticated users
// function Layout() {
//   const { user, logout } = useAuth();
//   const { projects = [] } = useProjects(); // Ensure default empty array

//   const [sidebarOpen, setSidebarOpen] = useState(true);
//   const [currentProjectName, setCurrentProjectName] = useState(null);

//   useEffect(() => {
//     if (projects && projects.length > 0) {
//       setCurrentProjectName(projects[0].name);
//     } else {
//       setCurrentProjectName(null);
//     }
//   }, [projects]);

//   const toggleSidebar = () => setSidebarOpen(prev => !prev);

//   const sidebarStyle = {
//     width: sidebarOpen ? '240px' : '70px',
//     transition: 'width 0.3s ease',
//     backgroundColor: '#459cf9ff',
//     color: '#ffffff',
//     height: '100vh',
//     padding: '16px 12px',
//     boxSizing: 'border-box',
//     display: 'flex',
//     flexDirection: 'column',
//     justifyContent: 'space-between',
//     boxShadow: '2px 0 8px rgba(0,0,0,0.1)',
//     position: 'fixed',
//     left: 0,
//     top: 0,
//     zIndex: 1000
//   };

//   const navLinkBaseStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     padding: '12px 16px',
//     color: '#ffffff',
//     textDecoration: 'none',
//     fontSize: '15px',
//     margin: '4px 0',
//     borderRadius: '8px',
//     transition: 'all 0.2s ease',
//     fontWeight: '500',
//     gap: '12px'
//   };

//   const navLinkActiveStyle = {
//     backgroundColor: '#ffffff',
//     color: '#1f2937'
//   };

//   const contentStyle = {
//     flex: 1,
//     padding: '24px',
//     backgroundColor: '#f9fafb',
//     height: '100vh',
//     overflowY: 'auto',
//     marginLeft: sidebarOpen ? '240px' : '70px',
//     transition: 'margin-left 0.3s ease'
//   };

//   const topbarStyle = {
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     backgroundColor: '#ffffff',
//     padding: '16px 24px',
//     borderBottom: '1px solid #e5e7eb',
//     boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
//     margin: '-24px -24px 24px -24px'
//   };

//   const appShellStyle = {
//     display: 'flex',
//     fontFamily: 'Segoe UI, Roboto, sans-serif',
//     fontSize: '14px',
//     color: '#111827',
//     minHeight: '100vh'
//   };

//   const menuButtonStyle = {
//     background: 'none',
//     border: 'none',
//     color: '#ffffff',
//     cursor: 'pointer',
//     padding: '8px',
//     borderRadius: '6px',
//     transition: 'background-color 0.2s ease'
//   };

//   const userInfoStyle = {
//     fontSize: '14px',
//     lineHeight: '1.4',
//     padding: '16px',
//     backgroundColor: '#ffffff',
//     borderRadius: '8px',
//     marginTop: '12px',
//     border: '1px solid #e5e7eb',
//     color: '#374151'
//   };

//   const btnLinkStyle = {
//     background: 'none',
//     border: 'none',
//     color: '#60a5fa',
//     cursor: 'pointer',
//     padding: '0',
//     marginTop: '8px',
//     fontSize: '13px',
//     textDecoration: 'underline'
//   };

//   const logoStyle = {
//     fontSize: '20px',
//     fontWeight: 'bold',
//     color: '#ffffff',
//     marginBottom: '24px',
//     padding: '0 8px'
//   };

//   const navSectionStyle = {
//     marginBottom: '24px'
//   };

//   const navItems = [
//     { path: '/for-you', label: 'For You', icon: '⭐' },
//     { path: '/projects', label: 'Projects', icon: '📁' },
//     { path: currentProjectName ? `/kanban/${currentProjectName}` : '/kanban/default', label: 'Boards', icon: '📊' },
//     { path: '/assets', label: 'Assets', icon: '🖼️' },
//     { path: '/timeline', label: 'Timeline', icon: '📅' },
//     { path: '/users', label: 'Users', icon: '👥' },
//   ];

//   return (
//     <div style={appShellStyle} role="application" aria-label="Ticketing application">
//       <aside style={sidebarStyle} aria-label="Sidebar navigation">
//         <div style={navSectionStyle}>
//           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
//             {sidebarOpen && <div style={logoStyle}>FLOW TRACK</div>}
//             <button
//               style={menuButtonStyle}
//               onClick={toggleSidebar}
//               aria-label="Toggle sidebar"
//               onMouseOver={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.2)'}
//               onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
//             >
//               <FiMenu size={20} />
//             </button>
//           </div>

//           <nav role="navigation" aria-label="Main">
//             {navItems.map(({ path, label, icon }) => (
//               <NavLink
//                 key={path}
//                 to={path}
//                 style={({ isActive }) =>
//                   isActive
//                     ? { ...navLinkBaseStyle, ...navLinkActiveStyle }
//                     : navLinkBaseStyle
//                 }
//                 end
//               >
//                 <span style={{ fontSize: '18px' }}>{icon}</span>
//                 {sidebarOpen && <span>{label}</span>}
//               </NavLink>
//             ))}
//           </nav>
//         </div>

//         <div style={navSectionStyle}>
//           {user ? (
//             <div style={userInfoStyle} aria-label="User Profile">
//               {sidebarOpen ? (
//                 <>
//                   <div style={{ fontWeight: '600', marginBottom: '4px' }}>{user.name || 'User'}</div>
//                   <div style={{ color: '#6b7280', fontSize: '13px', marginBottom: '8px' }}>{user.email || 'user@example.com'}</div>
//                   <button
//                     style={{ ...btnLinkStyle, color: '#4f46e5' }}
//                     onClick={logout}
//                     onMouseOver={(e) => e.target.style.color = '#6366f1'}
//                     onMouseOut={(e) => e.target.style.color = '#4f46e5'}
//                   >
//                     Sign out
//                   </button>
//                 </>
//               ) : (
//                 <div style={{ textAlign: 'center', color: '#374151' }}>👤</div>
//               )}
//             </div>
//           ) : (
//             <NavLink
//               to="/login"
//               style={({ isActive }) =>
//                 isActive
//                   ? { ...navLinkBaseStyle, ...navLinkActiveStyle }
//                   : navLinkBaseStyle
//               }
//             >
//               <span style={{ fontSize: '18px' }}>🔐</span>
//               {sidebarOpen && <span>Sign in</span>}
//             </NavLink>
//           )}
//         </div>
//       </aside>

//       <div style={contentStyle}>
//         <header style={topbarStyle} role="banner">
//           <div>
//             <h1 style={{ margin: 0, fontSize: '24px', fontWeight: '600', color: '#111827' }}>Flow Track</h1>
//           </div>
//           <div style={{ fontSize: '14px', color: '#6b7280' }}>Accessible demo • keyboard friendly</div>
//         </header>

//         <main id="main" tabIndex="-1" role="main" style={{ maxWidth: '1200px', margin: '0 auto' }}>
//           <Routes>
//             <Route path="/projects" element={<ProjectList />} />
//             <Route path="/projects/:id" element={<ProjectView />} />
//             <Route path="/kanban/:name" element={<KanbanBoard />} />
//             <Route path="/backlog/:id" element={<Backlog />} />
//             <Route path="/issues/new" element={<IssueCreate />} />
//             <Route path="/issues/:id" element={<IssueDetails />} />
//             <Route path="/assets" element={<Assets />} />
//             <Route path="/timeline" element={<Timeline />} />
//             <Route path="/users" element={<Users />} />
//             <Route path="/notifications" element={<Notifications />} />
//             <Route path="/for-you" element={<ForYou />} />
//             <Route path="*" element={<Navigate to="/for-you" replace />} />
//           </Routes>
//         </main>
//       </div>
//     </div>
//   );
// }







/////////////////

// import React, { useState, useEffect } from 'react';
// import { Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom';
// import { AuthProvider, useAuth } from './context/AuthContext';
// import { ProjectProvider, useProjects } from './context/ProjectContext';

// // Import your components
// import Login from './components/auth/Login'; // Assuming your file is named Login.js
// import Registration from './components/auth/Registration';
// import Users from './components/users/Users';
// import ProjectList from './components/projects/ProjectList';
// import ProjectView from './components/projects/ProjectView';
// import KanbanBoard from './components/boards/KanbanBoard';
// import Backlog from './components/backlog/Backlog';
// import IssueDetails from './components/issues/IssueDetails';
// import IssueCreate from './components/issues/IssueCreate';
// import Assets from './components/assets/Assets';
// import Timeline from './components/timeline/Timeline';
// import ForYou from './components/dashboard/ForYou';
// import Notifications from './components/notifications/Notifications';
// import { FiMenu } from 'react-icons/fi';

// // PrivateRoute: Only allows authenticated users
// function PrivateRoute({ children }) {
//   const { user, loading } = useAuth();
//   if (loading) {
//     return (
//       <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '24px', color: '#666' }}>
//         Loading user...
//       </div>
//     );
//   }
//   return user ? children : <Navigate to="/login" replace />;
// }

// export default function App() {
//   return (
//     <AuthProvider>
//       <ProjectProvider>
//         <Routes>
//           {/* The root path `/` will now redirect to `/login` by default. */}
//           <Route path="/" element={<InitialRootRedirect />} />

//           {/* Explicit routes for Login and Registration */}
//           <Route path="/login" element={<AuthPageWrapper component={Login} />} /> 
//           <Route path="/register" element={<AuthPageWrapper component={Registration} />} />

//           {/* All other routes are private, meaning they require authentication */}
//           <Route path="/*" element={
//             <PrivateRoute>
//               <Layout />
//             </PrivateRoute>
//           } />
//         </Routes>
//       </ProjectProvider>
//     </AuthProvider>
//   );
// }

// // Handles initial redirect from root to login
// function InitialRootRedirect() {
//   const navigate = useNavigate();
//   useEffect(() => {
//     navigate("/login", { replace: true });
//   }, [navigate]);
//   return null;
// }

// // Wrapper to handle redirection for auth pages (Login/Register)
// // If a user is already authenticated, they should not see login/register pages.
// function AuthPageWrapper({ component: Component }) {
//   const { user, loading } = useAuth();
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (!loading && user) {
//       // If user is logged in, redirect to the main dashboard
//       navigate("/for-you", { replace: true });
//     }
//   }, [user, loading, navigate]);

//   if (loading) {
//     return (
//       <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '24px', color: '#666' }}>
//         Loading authentication...
//       </div>
//     );
//   }

//   // Only render the component if the user is NOT authenticated
//   return user ? null : <Component />;
// }

// // Layout component remains unchanged as its logic is for authenticated users
// function Layout() {
//   const { user, logout } = useAuth();
//   const { projects = [] } = useProjects();

//   const [sidebarOpen, setSidebarOpen] = useState(true);
//   const [currentProjectName, setCurrentProjectName] = useState(null);

//   useEffect(() => {
//     if (projects && projects.length > 0) {
//       setCurrentProjectName(projects[0].name);
//     } else {
//       setCurrentProjectName(null);
//     }
//   }, [projects]);

//   const toggleSidebar = () => setSidebarOpen(prev => !prev);

//   const sidebarStyle = {
//     width: sidebarOpen ? '240px' : '70px',
//     transition: 'width 0.3s ease',
//     backgroundColor: '#459cf9ff',
//     color: '#ffffff',
//     height: '100vh',
//     padding: '16px 12px',
//     boxSizing: 'border-box',
//     display: 'flex',
//     flexDirection: 'column',
//     justifyContent: 'space-between',
//     boxShadow: '2px 0 8px rgba(0,0,0,0.1)',
//     position: 'fixed',
//     left: 0,
//     top: 0,
//     zIndex: 1000
//   };

//   const navLinkBaseStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     padding: '12px 16px',
//     color: '#ffffff',
//     textDecoration: 'none',
//     fontSize: '15px',
//     margin: '4px 0',
//     borderRadius: '8px',
//     transition: 'all 0.2s ease',
//     fontWeight: '500',
//     gap: '12px'
//   };

//   const navLinkActiveStyle = {
//     backgroundColor: '#ffffff',
//     color: '#1f2937'
//   };

//   const contentStyle = {
//     flex: 1,
//     padding: '24px',
//     backgroundColor: '#f9fafb',
//     height: '100vh',
//     overflowY: 'auto',
//     marginLeft: sidebarOpen ? '240px' : '70px',
//     transition: 'margin-left 0.3s ease'
//   };

//   const topbarStyle = {
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     backgroundColor: '#ffffff',
//     padding: '16px 24px',
//     borderBottom: '1px solid #e5e7eb',
//     boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
//     margin: '-24px -24px 24px -24px'
//   };

//   const appShellStyle = {
//     display: 'flex',
//     fontFamily: 'Segoe UI, Roboto, sans-serif',
//     fontSize: '14px',
//     color: '#111827',
//     minHeight: '100vh'
//   };

//   const menuButtonStyle = {
//     background: 'none',
//     border: 'none',
//     color: '#ffffff',
//     cursor: 'pointer',
//     padding: '8px',
//     borderRadius: '6px',
//     transition: 'background-color 0.2s ease'
//   };

//   const userInfoStyle = {
//     fontSize: '14px',
//     lineHeight: '1.4',
//     padding: '16px',
//     backgroundColor: '#ffffff',
//     borderRadius: '8px',
//     marginTop: '12px',
//     border: '1px solid #e5e7eb',
//     color: '#374151'
//   };

//   const btnLinkStyle = {
//     background: 'none',
//     border: 'none',
//     color: '#60a5fa',
//     cursor: 'pointer',
//     padding: '0',
//     marginTop: '8px',
//     fontSize: '13px',
//     textDecoration: 'underline'
//   };

//   const logoStyle = {
//     fontSize: '20px',
//     fontWeight: 'bold',
//     color: '#ffffff',
//     marginBottom: '24px',
//     padding: '0 8px'
//   };

//   const navSectionStyle = {
//     marginBottom: '24px'
//   };

//   const navItems = [
//     { path: '/for-you', label: 'For You', icon: '⭐' },
//     { path: '/projects', label: 'Projects', icon: '📁' },
//     { path: currentProjectName ? `/kanban/${currentProjectName}` : '/kanban/default', label: 'Boards', icon: '📊' },
//     { path: '/assets', label: 'Assets', icon: '🖼️' },
//     { path: '/timeline', label: 'Timeline', icon: '📅' },
//     { path: '/users', label: 'Users', icon: '👥' },
//   ];

//   return (
//     <div style={appShellStyle} role="application" aria-label="Ticketing application">
//       <aside style={sidebarStyle} aria-label="Sidebar navigation">
//         <div style={navSectionStyle}>
//           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
//             {sidebarOpen && <div style={logoStyle}>FLOW TRACK</div>}
//             <button
//               style={menuButtonStyle}
//               onClick={toggleSidebar}
//               aria-label="Toggle sidebar"
//               onMouseOver={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.2)'}
//               onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
//             >
//               <FiMenu size={20} />
//             </button>
//           </div>

//           <nav role="navigation" aria-label="Main">
//             {navItems.map(({ path, label, icon }) => (
//               <NavLink
//                 key={path}
//                 to={path}
//                 style={({ isActive }) =>
//                   isActive
//                     ? { ...navLinkBaseStyle, ...navLinkActiveStyle }
//                     : navLinkBaseStyle
//                 }
//                 end
//               >
//                 <span style={{ fontSize: '18px' }}>{icon}</span>
//                 {sidebarOpen && <span>{label}</span>}
//               </NavLink>
//             ))}
//           </nav>
//         </div>

//         <div style={navSectionStyle}>
//           {user ? (
//             <div style={userInfoStyle} aria-label="User Profile">
//               {sidebarOpen ? (
//                 <>
//                   <div style={{ fontWeight: '600', marginBottom: '4px' }}>{user.name || 'User'}</div>
//                   <div style={{ color: '#6b7280', fontSize: '13px', marginBottom: '8px' }}>{user.email || 'user@example.com'}</div>
//                   <button
//                     style={{ ...btnLinkStyle, color: '#4f46e5' }}
//                     onClick={logout}
//                     onMouseOver={(e) => e.target.style.color = '#6366f1'}
//                     onMouseOut={(e) => e.target.style.color = '#4f46e5'}
//                   >
//                     Sign out
//                   </button>
//                 </>
//               ) : (
//                 <div style={{ textAlign: 'center', color: '#374151' }}>👤</div>
//               )}
//             </div>
//           ) : (
//             <NavLink
//               to="/login"
//               style={({ isActive }) =>
//                 isActive
//                   ? { ...navLinkBaseStyle, ...navLinkActiveStyle }
//                   : navLinkBaseStyle
//               }
//             >
//               <span style={{ fontSize: '18px' }}>🔐</span>
//               {sidebarOpen && <span>Sign in</span>}
//             </NavLink>
//           )}
//         </div>
//       </aside>

//       <div style={contentStyle}>
//         <header style={topbarStyle} role="banner">
//           <div>
//             <h1 style={{ margin: 0, fontSize: '24px', fontWeight: '600', color: '#111827' }}>Flow Track</h1>
//           </div>
//           <div style={{ fontSize: '14px', color: '#6b7280' }}>Accessible demo • keyboard friendly</div>
//         </header>

//         <main id="main" tabIndex="-1" role="main" style={{ maxWidth: '1200px', margin: '0 auto' }}>
//           <Routes>
//             <Route path="/projects" element={<ProjectList />} />
//             <Route path="/projects/:id" element={<ProjectView />} />
//             <Route path="/kanban/:name" element={<KanbanBoard />} />
//             <Route path="/backlog/:id" element={<Backlog />} />
//             <Route path="/issues/new" element={<IssueCreate />} />
//             <Route path="/issues/:id" element={<IssueDetails />} />
//             <Route path="/assets" element={<Assets />} />
//             <Route path="/timeline" element={<Timeline />} />
//             <Route path="/users" element={<Users />} />
//             <Route path="/notifications" element={<Notifications />} />
//             <Route path="/for-you" element={<ForYou />} />
//             <Route path="*" element={<Navigate to="/for-you" replace />} />
//           </Routes>
//         </main>
//       </div>
//     </div>
//   );
// }









// import React, { useState, useEffect } from 'react';
// import { Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom';
// import { AuthProvider, useAuth } from './context/AuthContext'; // Updated import for AuthProvider and useAuth
// import { ProjectProvider, useProjects } from './context/ProjectContext'; // Assuming ProjectContext exists

// // Import your components
// import Login from './components/auth/Login';
// import Registration from './components/auth/Registration';
// import Users from './components/users/Users';
// import ProjectList from './components/projects/ProjectList';
// import ProjectView from './components/projects/ProjectView';
// import KanbanBoard from './components/boards/KanbanBoard';
// import Backlog from './components/backlog/Backlog';
// import IssueDetails from './components/issues/IssueDetails';
// import IssueCreate from './components/issues/IssueCreate';
// import Assets from './components/assets/Assets';
// import Timeline from './components/timeline/Timeline';
// import ForYou from './components/dashboard/ForYou';
// import Notifications from './components/notifications/Notifications';
// import { FiMenu } from 'react-icons/fi';

// // PrivateRoute: Only allows authenticated users
// function PrivateRoute({ children }) {
//   const { user, loading } = useAuth();

//   if (loading) {
//     return (
//       <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '24px', color: '#666' }}>
//         Loading user...
//       </div>
//     );
//   }

//   return user ? children : <Navigate to="/login" replace />;
// }

// export default function App() {
//   return (
//     <AuthProvider>
//       <ProjectProvider> {/* Assuming you have a ProjectProvider */}
//         <Routes>
//           {/* The root path `/` will now redirect to `/login` by default. */}
//           <Route path="/" element={<InitialRootRedirect />} />

//           {/* Explicit routes for Login and Registration */}
//           <Route path="/login" element={<AuthPageWrapper component={Login} />} /> 
//           <Route path="/register" element={<AuthPageWrapper component={Registration} />} />

//           {/* All other routes are private, meaning they require authentication */}
//           <Route path="/*" element={
//             <PrivateRoute>
//               <Layout />
//             </PrivateRoute>
//           } />
//         </Routes>
//       </ProjectProvider>
//     </AuthProvider>
//   );
// }

// // Handles initial redirect from root to login
// function InitialRootRedirect() {
//   const navigate = useNavigate();
//   useEffect(() => {
//     navigate("/login", { replace: true });
//   }, [navigate]);
//   return null;
// }

// // Wrapper to handle redirection for auth pages (Login/Register)
// // If a user is already authenticated, they should not see login/register pages.
// function AuthPageWrapper({ component: Component }) {
//   const { user, loading } = useAuth();
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (!loading && user) {
//       // If user is logged in, redirect to the main dashboard
//       navigate("/for-you", { replace: true });
//     }
//   }, [user, loading, navigate]);

//   if (loading) {
//     return (
//       <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '24px', color: '#666' }}>
//         Loading authentication...
//       </div>
//     );
//   }

//   // Only render the component if the user is NOT authenticated
//   return user ? null : <Component />;
// }

// // Layout component for authenticated users
// function Layout() {
//   const { user, logout } = useAuth();
//   // Ensure useProjects is safely handled if it might return undefined or null initially
//   const { projects = [] } = useProjects() || {}; 

//   const [sidebarOpen, setSidebarOpen] = useState(true);
//   const [currentProjectName, setCurrentProjectName] = useState(null);

//   useEffect(() => {
//     if (projects && projects.length > 0) {
//       // You might want to get the actual current project from context or URL
//       setCurrentProjectName(projects[0].name); 
//     } else {
//       setCurrentProjectName(null);
//     }
//   }, [projects]);

//   const toggleSidebar = () => setSidebarOpen(prev => !prev);

//   const sidebarStyle = {
//     width: sidebarOpen ? '240px' : '70px',
//     transition: 'width 0.3s ease',
//     backgroundColor: '#459cf9ff',
//     color: '#ffffff',
//     height: '100vh',
//     padding: '16px 12px',
//     boxSizing: 'border-box',
//     display: 'flex',
//     flexDirection: 'column',
//     justifyContent: 'space-between',
//     boxShadow: '2px 0 8px rgba(0,0,0,0.1)',
//     position: 'fixed',
//     left: 0,
//     top: 0,
//     zIndex: 1000
//   };

//   const navLinkBaseStyle = {
//     display: 'flex',
//     alignItems: 'center',
//     padding: '12px 16px',
//     color: '#ffffff',
//     textDecoration: 'none',
//     fontSize: '15px',
//     margin: '4px 0',
//     borderRadius: '8px',
//     transition: 'all 0.2s ease',
//     fontWeight: '500',
//     gap: '12px'
//   };

//   const navLinkActiveStyle = {
//     backgroundColor: '#ffffff',
//     color: '#1f2937'
//   };

//   const contentStyle = {
//     flex: 1,
//     padding: '24px',
//     backgroundColor: '#f9fafb',
//     height: '100vh',
//     overflowY: 'auto',
//     marginLeft: sidebarOpen ? '240px' : '70px',
//     transition: 'margin-left 0.3s ease'
//   };

//   const topbarStyle = {
//     display: 'flex',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     backgroundColor: '#ffffff',
//     padding: '16px 24px',
//     borderBottom: '1px solid #e5e7eb',
//     boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
//     margin: '-24px -24px 24px -24px'
//   };

//   const appShellStyle = {
//     display: 'flex',
//     fontFamily: 'Segoe UI, Roboto, sans-serif',
//     fontSize: '14px',
//     color: '#111827',
//     minHeight: '100vh'
//   };

//   const menuButtonStyle = {
//     background: 'none',
//     border: 'none',
//     color: '#ffffff',
//     cursor: 'pointer',
//     padding: '8px',
//     borderRadius: '6px',
//     transition: 'background-color 0.2s ease'
//   };

//   const userInfoStyle = {
//     fontSize: '14px',
//     lineHeight: '1.4',
//     padding: '16px',
//     backgroundColor: '#ffffff',
//     borderRadius: '8px',
//     marginTop: '12px',
//     border: '1px solid #e5e7eb',
//     color: '#374151'
//   };

//   const btnLinkStyle = {
//     background: 'none',
//     border: 'none',
//     color: '#60a5fa',
//     cursor: 'pointer',
//     padding: '0',
//     marginTop: '8px',
//     fontSize: '13px',
//     textDecoration: 'underline'
//   };

//   const logoStyle = {
//     fontSize: '20px',
//     fontWeight: 'bold',
//     color: '#ffffff',
//     marginBottom: '24px',
//     padding: '0 8px'
//   };

//   const navSectionStyle = {
//     marginBottom: '24px'
//   };

//   // Dynamically set boards path based on currentProjectName
//   const boardPath = currentProjectName ? `/kanban/${currentProjectName}` : '/kanban/default';

//   const navItems = [
//     { path: '/for-you', label: 'For You', icon: '⭐' },
//     { path: '/projects', label: 'Projects', icon: '📁' },
//     { path: boardPath, label: 'Boards', icon: '📊' }, // Use the dynamic path
//     { path: '/assets', label: 'Assets', icon: '🖼️' },
//     { path: '/timeline', label: 'Timeline', icon: '📅' },
//     { path: '/users', label: 'Users', icon: '👥' },
//   ];

//   return (
//     <div style={appShellStyle} role="application" aria-label="Ticketing application">
//       <aside style={sidebarStyle} aria-label="Sidebar navigation">
//         <div style={navSectionStyle}>
//           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
//             {sidebarOpen && <div style={logoStyle}>FLOW TRACK</div>}
//             <button
//               style={menuButtonStyle}
//               onClick={toggleSidebar}
//               aria-label="Toggle sidebar"
//               onMouseOver={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.2)'}
//               onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
//             >
//               <FiMenu size={20} />
//             </button>
//           </div>

//           <nav role="navigation" aria-label="Main">
//             {navItems.map(({ path, label, icon }) => (
//               <NavLink
//                 key={path}
//                 to={path}
//                 style={({ isActive }) =>
//                   isActive
//                     ? { ...navLinkBaseStyle, ...navLinkActiveStyle }
//                     : navLinkBaseStyle
//                 }
//                 // 'end' prop ensures exact match for parent paths, e.g., /projects vs /projects/123
//                 // For /kanban/:name, it will match based on the dynamic path
//                 end={path === '/for-you' || path === '/projects' || path === '/assets' || path === '/timeline' || path === '/users'}
//               >
//                 <span style={{ fontSize: '18px' }}>{icon}</span>
//                 {sidebarOpen && <span>{label}</span>}
//               </NavLink>
//             ))}
//           </nav>
//         </div>

//         <div style={navSectionStyle}>
//           {user ? (
//             <div style={userInfoStyle} aria-label="User Profile">
//               {sidebarOpen ? (
//                 <>
//                   <div style={{ fontWeight: '600', marginBottom: '4px' }}>{user.name || 'User'}</div>
//                   <div style={{ color: '#6b7280', fontSize: '13px', marginBottom: '8px' }}>{user.email || 'user@example.com'}</div>
//                   <button
//                     style={{ ...btnLinkStyle, color: '#4f46e5' }}
//                     onClick={logout}
//                     onMouseOver={(e) => e.target.style.color = '#6366f1'}
//                     onMouseOut={(e) => e.target.style.color = '#4f46e5'}
//                   >
//                     Sign out
//                   </button>
//                 </>
//               ) : (
//                 <div style={{ textAlign: 'center', color: '#374151' }}>👤</div>
//               )}
//             </div>
//           ) : (
//             <NavLink
//               to="/login"
//               style={({ isActive }) =>
//                 isActive
//                   ? { ...navLinkBaseStyle, ...navLinkActiveStyle }
//                   : navLinkBaseStyle
//               }
//             >
//               <span style={{ fontSize: '18px' }}>🔐</span>
//               {sidebarOpen && <span>Sign in</span>}
//             </NavLink>
//           )}
//         </div>
//       </aside>

//       <div style={contentStyle}>
//         <header style={topbarStyle} role="banner">
//           <div>
//             <h1 style={{ margin: 0, fontSize: '24px', fontWeight: '600', color: '#111827' }}>Flow Track</h1>
//           </div>
//           <div style={{ fontSize: '14px', color: '#6b7280' }}>Accessible demo • keyboard friendly</div>
//         </header>

//         <main id="main" tabIndex="-1" role="main" style={{ maxWidth: '1200px', margin: '0 auto' }}>
//           <Routes>
//             <Route path="/projects" element={<ProjectList />} />
//             <Route path="/projects/:id" element={<ProjectView />} />
//             <Route path="/kanban/:name" element={<KanbanBoard />} />
//             <Route path="/backlog/:id" element={<Backlog />} />
//             <Route path="/issues/new" element={<IssueCreate />} />
//             <Route path="/issues/:id" element={<IssueDetails />} />
//             <Route path="/assets" element={<Assets />} />
//             <Route path="/timeline" element={<Timeline />} />
//             <Route path="/users" element={<Users />} />
//             <Route path="/notifications" element={<Notifications />} />
//             <Route path="/for-you" element={<ForYou />} />
//             <Route path="*" element={<Navigate to="/for-you" replace />} />
//           </Routes>
//         </main>
//       </div>
//     </div>
//   );
// }














import React, { useState, useEffect } from 'react';
import { Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext'; // Updated import for AuthProvider and useAuth
import { ProjectProvider, useProjects } from './context/ProjectContext'; // Assuming ProjectContext exists

// Import your components
import Login from './components/auth/Login';
import Registration from './components/auth/Registration';
import Users from './components/users/Users';
import ProjectList from './components/projects/ProjectList';
import ProjectView from './components/projects/ProjectView';
import KanbanBoard from './components/boards/KanbanBoard';
import Backlog from './components/backlog/Backlog';
import IssueDetails from './components/issues/IssueDetails';
import IssueCreate from './components/issues/IssueCreate';
import Assets from './components/assets/Assets';
import Timeline from './components/timeline/Timeline';
import ForYou from './components/dashboard/ForYou';
import Notifications from './components/notifications/Notifications';
import { FiMenu } from 'react-icons/fi';

// PrivateRoute: Only allows authenticated users
function PrivateRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '24px', color: '#666' }}>
        Loading user...
      </div>
    );
  }

  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <AuthProvider>
      <ProjectProvider> {/* Assuming you have a ProjectProvider */}
        <Routes>
          {/* The root path `/` will now redirect to `/login` by default. */}
          <Route path="/" element={<InitialRootRedirect />} />

          {/* Explicit routes for Login and Registration */}
          <Route path="/login" element={<AuthPageWrapper component={Login} />} /> 
          <Route path="/register" element={<AuthPageWrapper component={Registration} />} />

          {/* All other routes are private, meaning they require authentication */}
          <Route path="/*" element={
            <PrivateRoute>
              <Layout />
            </PrivateRoute>
          } />
        </Routes>
      </ProjectProvider>
    </AuthProvider>
  );
}

// Handles initial redirect from root to login
function InitialRootRedirect() {
  const navigate = useNavigate();
  useEffect(() => {
    navigate("/login", { replace: true });
  }, [navigate]);
  return null;
}

// Wrapper to handle redirection for auth pages (Login/Register)
// If a user is already authenticated, they should not see login/register pages.
function AuthPageWrapper({ component: Component }) {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      // If user is logged in, redirect to the main dashboard
      navigate("/for-you", { replace: true });
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '24px', color: '#666' }}>
        Loading authentication...
      </div>
    );
  }

  // Only render the component if the user is NOT authenticated
  return user ? null : <Component />;
}

// Layout component for authenticated users
function Layout() {
  const { user, logout } = useAuth();
  // Ensure useProjects is safely handled if it might return undefined or null initially
  const { projects = [] } = useProjects() || {}; 

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [currentProjectName, setCurrentProjectName] = useState(null);

  useEffect(() => {
    if (projects && projects.length > 0) {
      // You might want to get the actual current project from context or URL
      setCurrentProjectName(projects[0].name); 
    } else {
      setCurrentProjectName(null);
    }
  }, [projects]);

  const toggleSidebar = () => setSidebarOpen(prev => !prev);

  const sidebarStyle = {
    width: sidebarOpen ? '240px' : '70px',
    transition: 'width 0.3s ease',
    backgroundColor: '#459cf9ff',
    color: '#ffffff',
    height: '100vh',
    padding: '16px 12px',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    boxShadow: '2px 0 8px rgba(0,0,0,0.1)',
    position: 'fixed',
    left: 0,
    top: 0,
    zIndex: 1000
  };

  const navLinkBaseStyle = {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 16px',
    color: '#ffffff',
    textDecoration: 'none',
    fontSize: '15px',
    margin: '4px 0',
    borderRadius: '8px',
    transition: 'all 0.2s ease',
    fontWeight: '500',
    gap: '12px'
  };

  const navLinkActiveStyle = {
    backgroundColor: '#ffffff',
    color: '#1f2937'
  };

  const contentStyle = {
    flex: 1,
    padding: '24px',
    backgroundColor: '#f9fafb',
    height: '100vh',
    overflowY: 'auto',
    marginLeft: sidebarOpen ? '240px' : '70px',
    transition: 'margin-left 0.3s ease'
  };

  const topbarStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: '16px 24px',
    borderBottom: '1px solid #e5e7eb',
    boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
    margin: '-24px -24px 24px -24px'
  };

  const appShellStyle = {
    display: 'flex',
    fontFamily: 'Segoe UI, Roboto, sans-serif',
    fontSize: '14px',
    color: '#111827',
    minHeight: '100vh'
  };

  const menuButtonStyle = {
    background: 'none',
    border: 'none',
    color: '#ffffff',
    cursor: 'pointer',
    padding: '8px',
    borderRadius: '6px',
    transition: 'background-color 0.2s ease'
  };

  const userInfoStyle = {
    fontSize: '14px',
    lineHeight: '1.4',
    padding: '16px',
    backgroundColor: '#ffffff',
    borderRadius: '8px',
    marginTop: '12px',
    border: '1px solid #e5e7eb',
    color: '#374151'
  };

  const btnLinkStyle = {
    background: 'none',
    border: 'none',
    color: '#60a5fa',
    cursor: 'pointer',
    padding: '0',
    marginTop: '8px',
    fontSize: '13px',
    textDecoration: 'underline'
  };

  const logoStyle = {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: '24px',
    padding: '0 8px'
  };

  const navSectionStyle = {
    marginBottom: '24px'
  };

  // Dynamically set boards path based on currentProjectName
  const boardPath = currentProjectName ? `/kanban/${currentProjectName}` : '/kanban/default';

  const navItems = [
    { path: '/for-you', label: 'For You', icon: '⭐' },
    { path: '/projects', label: 'Projects', icon: '📁' },
    { path: boardPath, label: 'Boards', icon: '📊' }, // Use the dynamic path
    { path: '/assets', label: 'Assets', icon: '🖼️' },
    { path: '/timeline', label: 'Timeline', icon: '📅' },
    { path: '/users', label: 'Users', icon: '👥' },
  ];

  return (
    <div style={appShellStyle} role="application" aria-label="Ticketing application">
      <aside style={sidebarStyle} aria-label="Sidebar navigation">
        <div style={navSectionStyle}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            {sidebarOpen && <div style={logoStyle}>FLOW TRACK</div>}
            <button
              style={menuButtonStyle}
              onClick={toggleSidebar}
              aria-label="Toggle sidebar"
              onMouseOver={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.2)'}
              onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
            >
              <FiMenu size={20} />
            </button>
          </div>

          <nav role="navigation" aria-label="Main">
            {navItems.map(({ path, label, icon }) => (
              <NavLink
                key={path}
                to={path}
                style={({ isActive }) =>
                  isActive
                    ? { ...navLinkBaseStyle, ...navLinkActiveStyle }
                    : navLinkBaseStyle
                }
                // 'end' prop ensures exact match for parent paths, e.g., /projects vs /projects/123
                // For /kanban/:name, it will match based on the dynamic path
                end={path === '/for-you' || path === '/projects' || path === '/assets' || path === '/timeline' || path === '/users'}
              >
                <span style={{ fontSize: '18px' }}>{icon}</span>
                {sidebarOpen && <span>{label}</span>}
              </NavLink>
            ))}
          </nav>
        </div>

        <div style={navSectionStyle}>
          {user ? (
            <div style={userInfoStyle} aria-label="User Profile">
              {sidebarOpen ? (
                <>
                  <div style={{ fontWeight: '600', marginBottom: '4px' }}>{user.name || 'User'}</div>
                  <div style={{ color: '#6b7280', fontSize: '13px', marginBottom: '8px' }}>{user.email || 'user@example.com'}</div>
                  <button
                    style={{ ...btnLinkStyle, color: '#4f46e5' }}
                    onClick={logout}
                    onMouseOver={(e) => e.target.style.color = '#6366f1'}
                    onMouseOut={(e) => e.target.style.color = '#4f46e5'}
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <div style={{ textAlign: 'center', color: '#374151' }}>👤</div>
              )}
            </div>
          ) : (
            <NavLink
              to="/login"
              style={({ isActive }) =>
                isActive
                  ? { ...navLinkBaseStyle, ...navLinkActiveStyle }
                  : navLinkBaseStyle
              }
            >
              <span style={{ fontSize: '18px' }}>🔐</span>
              {sidebarOpen && <span>Sign in</span>}
            </NavLink>
          )}
        </div>
      </aside>

      <div style={contentStyle}>
        <header style={topbarStyle} role="banner">
          <div>
            <h1 style={{ margin: 0, fontSize: '24px', fontWeight: '600', color: '#111827' }}>Flow Track</h1>
          </div>
          <div style={{ fontSize: '14px', color: '#6b7280' }}>Accessible demo • keyboard friendly</div>
        </header>

        <main id="main" tabIndex="-1" role="main" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <Routes>
            <Route path="/projects" element={<ProjectList />} />
            <Route path="/projects/:id" element={<ProjectView />} />
            <Route path="/kanban/:name" element={<KanbanBoard />} />
            <Route path="/backlog/:id" element={<Backlog />} />
            <Route path="/issues/new" element={<IssueCreate />} />
            <Route path="/issues/:id" element={<IssueDetails />} />
            <Route path="/assets" element={<Assets />} />
            <Route path="/timeline" element={<Timeline />} />
            <Route path="/users" element={<Users />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/for-you" element={<ForYou />} />
            <Route path="*" element={<Navigate to="/for-you" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
