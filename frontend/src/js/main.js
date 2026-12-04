import { initAuth, isAuthenticated } from './auth.js';
import { showDashboard } from './dashboard.js';
import { byId } from './utils.js';
function showAuth(){byId('auth-panel').classList.remove('hidden');byId('dashboard').classList.add('hidden');byId('navbar').innerHTML='<div class="brand"><span class="brand-mark">P</span>PeopleOps</div>';byId('sidebar').innerHTML=''}
initAuth(showDashboard);
window.addEventListener('auth-changed',()=>{showAuth()});
if(isAuthenticated())showDashboard();else showAuth();
