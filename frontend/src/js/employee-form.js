import { api } from './api.js';
import { validateEmployee } from './validation.js';
import { byId } from './utils.js';
import { notify } from './notification.js';
import { closeModal } from './components/modal.js';
import { refreshEmployees } from './employee.js';
export function initEmployeeForm(){byId('employee-form').addEventListener('submit',async e=>{e.preventDefault();const form=e.currentTarget;const data=Object.fromEntries(new FormData(form));const id=data.id;delete data.id;const errors=validateEmployee(data);if(errors.length){notify(errors[0],'error');return}try{if(id)await api.updateEmployee(id,data);else await api.createEmployee(data);closeModal();notify(id?'Employee updated.':'Employee created.');await refreshEmployees()}catch(err){notify(err.message,'error')}})}
