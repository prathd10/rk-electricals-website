import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home           from './pages/Home'
import Login          from './pages/Login'
import AdminLayout    from './components/admin/Layout'
import Dashboard      from './pages/admin/Dashboard'
import TestimonialsAdmin from './pages/admin/TestimonialsAdmin'
import ProjectsAdmin  from './pages/admin/ProjectsAdmin'
import LeadsAdmin     from './pages/admin/LeadsAdmin'
import ProtectedRoute from './components/ProtectedRoute'

import PublicLayout   from './components/public/PublicLayout'
import NotFound       from './pages/NotFound'
import Amc            from './pages/Amc'
import Designers      from './pages/Designers'
import About          from './pages/About'
import ContactPage    from './pages/ContactPage'
import ServicesPage   from './pages/ServicesPage'
import BlogsPage      from './pages/BlogsPage'
import BlogPostPage   from './pages/BlogPostPage'
import AreaPage       from './pages/AreaPage'
import PrivacyPolicy  from './pages/PrivacyPolicy'
import TermsOfUse     from './pages/TermsOfUse'
import { AREAS }      from './data/areaData'

// Routes are shared by the browser app and the build-time prerender
export function AppRoutes() {
  return (
      <Routes>
        {/* Public */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/amc" element={<Amc />} />
          <Route path="/designers" element={<Designers />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/blogs/:slug" element={<BlogPostPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsOfUse />} />
          {AREAS.map(a => (
            <Route key={a.slug} path={`/${a.slug}`} element={<AreaPage area={a} />} />
          ))}
        </Route>
        
        <Route path="/admin/login" element={<Login />} />

        {/* Admin (protected) */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index                   element={<Dashboard />} />
          <Route path="testimonials"     element={<TestimonialsAdmin />} />
          <Route path="projects"         element={<ProjectsAdmin />} />
          <Route path="leads"            element={<LeadsAdmin />} />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<NotFound />} />
      </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
