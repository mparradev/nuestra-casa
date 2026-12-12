export const input = {left:false,right:false,jump:false,interact:false,locked:false,clear(){this.left=false;this.right=false;this.jump=false;this.interact=false}};
window.addEventListener('blur',()=>input.clear());
