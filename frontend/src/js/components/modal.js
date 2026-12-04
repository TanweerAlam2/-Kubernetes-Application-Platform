import { byId } from '../utils.js';
export function closeModal(){byId('employee-modal').classList.add('hidden')}
export function openModal(employee=null){const form=byId('employee-form');form.reset();form.elements.id.value=employee?.id||'';for(const key of ['name','email','department','job_title'])form.elements[key].value=employee?.[key]||'';byId('modal-title').textContent=employee?'Edit employee':'Add employee';byId('employee-modal').classList.remove('hidden');form.elements.name.focus()}
export function initModal(){byId('modal-close').addEventListener('click',closeModal);byId('modal-cancel').addEventListener('click',closeModal);byId('employee-modal').addEventListener('click',e=>{if(e.target.id==='employee-modal')closeModal()})}
