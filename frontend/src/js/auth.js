import { api } from './api.js';
import { TOKEN_KEY, USER_KEY } from './config.js';
import { byId } from './utils.js';
import { notify } from './notification.js';
import { validateCredentials } from './validation.js';
let registerMode=false;
export function currentUser(){try{return JSON.parse(localStorage.getItem(USER_KEY)||'null')}catch{return null}}
export function isAuthenticated(){return Boolean(localStorage.getItem(TOKEN_KEY))}
export function logout(){localStorage.removeItem(TOKEN_KEY);localStorage.removeItem(USER_KEY);window.dispatchEvent(new Event('auth-changed'))}
export function initAuth(onAuthenticated){
 const form=byId('auth-form'),toggle=byId('auth-toggle'),nameField=byId('name-field'),submit=byId('auth-submit');
 toggle.addEventListener('click',()=>{registerMode=!registerMode;nameField.classList.toggle('hidden',!registerMode);nameField.querySelector('input').required=registerMode;submit.textContent=registerMode?'Create account':'Sign in';toggle.textContent=registerMode?'Already registered? Sign in':'Need an account? Register'});
 form.addEventListener('submit',async e=>{e.preventDefault();const data=Object.fromEntries(new FormData(form));const errors=validateCredentials(data);if(registerMode && (!data.name||data.name.trim().length<2))errors.push('Enter your name.');if(errors.length){notify(errors[0],'error');return}
 try{const result=registerMode?await api.register(data):await api.login(data);localStorage.setItem(TOKEN_KEY,result.data.token);localStorage.setItem(USER_KEY,JSON.stringify(result.data.user));form.reset();notify(registerMode?'Account created. Welcome!':'Signed in successfully.');onAuthenticated()}catch(err){notify(err.message,'error')}});
}
