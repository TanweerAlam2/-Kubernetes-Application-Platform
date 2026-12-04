import { currentUser, logout } from '../auth.js';
import { byId } from '../utils.js';
export function renderNavbar(){const user=currentUser();byId('navbar').innerHTML=`<div class="brand"><span class="brand-mark">P</span>PeopleOps</div><div class="nav-user"><span id="user-email">${user?.email||''}</span><button class="btn secondary" id="logout-btn">Sign out</button></div>`;byId('logout-btn')?.addEventListener('click',logout)}
