export function validateEmployee(employee) {
  const errors=[];
  if(!employee.name || employee.name.trim().length<2) errors.push('Name must contain at least 2 characters.');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(employee.email||'')) errors.push('Enter a valid email address.');
  if(!employee.department || !employee.department.trim()) errors.push('Department is required.');
  return errors;
}
export function validateCredentials({email,password}) {
  const errors=[]; if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email||'')) errors.push('Enter a valid email address.');
  if(!password || password.length<8) errors.push('Password must be at least 8 characters.'); return errors;
}
