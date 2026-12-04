import { byId } from './utils.js';
export function notify(message,type='success') { const node=document.createElement('div'); node.className=`toast ${type==='error'?'error':''}`; node.textContent=message; byId('toast-region').append(node); setTimeout(()=>node.remove(),3500); }
