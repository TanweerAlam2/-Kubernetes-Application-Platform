import { byId } from './utils.js';
import { renderNavbar } from './components/navbar.js';
import { renderSidebar } from './components/sidebar.js';
import { initEmployees, loadEmployees } from './employee.js';
import { initEmployeeForm } from './employee-form.js';
import { initModal } from './components/modal.js';
export async function showDashboard(){byId('auth-panel').classList.add('hidden');byId('dashboard').classList.remove('hidden');renderNavbar();renderSidebar();initEmployees();initEmployeeForm();initModal();await loadEmployees()}
