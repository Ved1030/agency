export {
  register,
  login,
  logout,
  refreshToken,
  getMe,
} from './auth.controller';
export { createContact, getContacts, deleteContact } from './contact.controller';
export { createLead, getLeads, updateLead, deleteLead } from './lead.controller';
export {
  createProject,
  getProjects,
  getProject,
  updateProject,
  deleteProject,
} from './project.controller';
export { createBlog, getBlogs, updateBlog, deleteBlog } from './blog.controller';
export { createClient, getClients, updateClient, deleteClient } from './client.controller';
