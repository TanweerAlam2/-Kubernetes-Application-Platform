import { API_BASE_URL, TOKEN_KEY } from './config.js';
export async function request(path, options={}) {
  const headers={'Content-Type':'application/json',...(options.headers||{})};
  const token=localStorage.getItem(TOKEN_KEY); if(token) headers.Authorization=`Bearer ${token}`;
  const response=await fetch(`${API_BASE_URL}${path}`,{...options,headers});
  const payload= response.status===204 ? null : await response.json().catch(()=>({message:'Invalid server response'}));
  if(!response.ok) throw new Error(payload?.message || `Request failed (${response.status})`);
  return payload;
}
export const api={
  register:(data)=>request('/auth/register',{method:'POST',body:JSON.stringify(data)}),
  login:(data)=>request('/auth/login',{method:'POST',body:JSON.stringify(data)}),
  employees:()=>request('/employees'),
  createEmployee:(data)=>request('/employees',{method:'POST',body:JSON.stringify(data)}),
  updateEmployee:(id,data)=>request(`/employees/${encodeURIComponent(id)}`,{method:'PUT',body:JSON.stringify(data)}),
  deleteEmployee:(id)=>request(`/employees/${encodeURIComponent(id)}`,{method:'DELETE'})
};
