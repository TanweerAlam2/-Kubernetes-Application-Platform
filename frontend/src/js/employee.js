import { api } from './api.js';
import { employeeRow } from './components/employee-card.js';
import { openModal } from './components/modal.js';
import { byId } from './utils.js';
import { notify } from './notification.js';
let employees=[];
export async function loadEmployees(){try{const result=await api.employees();employees=result.data;renderEmployees();}catch(e){byId('employee-list').innerHTML='<tr><td colspan="5">Unable to load employees.</td></tr>';notify(e.message,'error')}}
function renderEmployees(){const q=byId('employee-search').value.toLowerCase();const filtered=employees.filter(e=>[e.name,e.email,e.department,e.job_title].join(' ').toLowerCase().includes(q));byId('employee-list').innerHTML=filtered.length?filtered.map(employeeRow).join(''):'<tr><td colspan="5">No employees found. Add your first employee.</td></tr>';byId('employee-count').textContent=employees.length;byId('department-count').textContent=new Set(employees.map(e=>e.department)).size;}
export function initEmployees(){byId('employee-search').addEventListener('input',renderEmployees);byId('add-employee').addEventListener('click',()=>openModal());byId('employee-list').addEventListener('click',async e=>{const button=e.target.closest('button[data-action]');if(!button)return;const employee=employees.find(x=>String(x.id)===button.dataset.id);if(!employee)return;if(button.dataset.action==='edit')openModal(employee);else if(confirm(`Delete ${employee.name}?`)){try{await api.deleteEmployee(employee.id);notify('Employee deleted.');await loadEmployees()}catch(err){notify(err.message,'error')}}})}
export function refreshEmployees(){return loadEmployees()}
