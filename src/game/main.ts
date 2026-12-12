import * as Phaser from 'phaser';
import { activities, rooms } from '../data/content';
import { useGame } from '../stores/gameStore';
import { input } from './input';
import { audio } from './systems/AudioSystem';
import { EventBus } from './EventBus';
import { drawLivingRoomObject } from './assets/livingRoom';
import { drawQuestionObject } from './assets/questionObjects';
class House extends Phaser.Scene {
 player!: Phaser.Physics.Arcade.Sprite; cat!: Phaser.GameObjects.Image; keys!: Record<string,Phaser.Input.Keyboard.Key>; near = ''; lastStep=0; previousJump=false; previousInteract=false;
 constructor(){super('House')}
 create(){
 const state=useGame.getState(); const room=rooms.find(r=>r.id===state.room) || rooms[0];
 this.cameras.main.setBackgroundColor(room.color); const g=this.add.graphics();
 // Original pixel art, drawn on a small virtual canvas.
 g.fillStyle(0xefdcc4).fillRect(0,20,480,126); g.fillStyle(0xb97d69).fillRect(0,20,480,6); g.fillStyle(0x906d5b).fillRect(0,141,480,8); g.fillStyle(0x795347).fillRect(0,149,480,31);
 if(room.id==='exterior'||room.id==='jardin') {g.fillStyle(0xa9d5cd).fillRect(0,0,480,145);g.fillStyle(0xe8eee0).fillRect(35,25,42,8).fillRect(44,19,23,8).fillRect(270,35,44,8);g.fillStyle(0x8db77d).fillRect(0,132,480,18); for(let x=12;x<480;x+=27){g.fillStyle(0x608d61).fillRect(x,125,2,8);g.fillStyle(x%2?0xf0b3a2:0xffe1a7).fillRect(x-2,122,6,4)}}
 else { for(let x=20;x<480;x+=88){g.fillStyle(0xb58c77).fillRect(x,42,38,37);g.fillStyle(0x9cc4c0).fillRect(x+3,45,32,31);g.fillStyle(0xeee0ca).fillRect(x+18,45,2,31).fillRect(x+3,60,32,2)} }
 // The exterior has one visible house entrance; interior doors connect rooms.
 if(room.id==='exterior') {
 g.fillStyle(0x69483f).fillTriangle(265,70,355,15,445,70);
 g.fillStyle(0xaa6258).fillTriangle(272,67,355,20,438,67);
 g.fillStyle(0x765045).fillRect(280,65,150,77);
 g.fillStyle(0xf0d1aa).fillRect(284,68,142,74);
 g.fillStyle(0x9b6a55).fillRect(298,79,31,29).fillRect(389,79,27,29);
 g.fillStyle(0x9dc9c5).fillRect(301,82,25,23).fillRect(392,82,21,23);
 g.fillStyle(0xf3dfbb).fillRect(312,82,3,23).fillRect(301,92,25,3).fillRect(401,82,3,23);
 g.fillStyle(0x6d493e).fillRect(339,81,32,61);g.fillStyle(0xa77058).fillRect(342,84,26,58);g.fillStyle(0xe8c17d).fillRect(361,113,3,4);
 // Mailbox and little path.
 g.fillStyle(0x79594b).fillRect(173,117,4,25);g.fillStyle(0x6e4b43).fillRect(162,100,25,18);g.fillStyle(0xb95f58).fillRect(165,103,19,12);g.fillStyle(0xf2d1a4).fillRect(168,106,13,2);
 g.fillStyle(0xd4bc92).fillRect(335,142,45,7);
 }
 for(const x of room.id==='exterior'?[]:[20,440]){g.fillStyle(0x68493f).fillRect(x,76,26,66);g.fillStyle(0xa86f59).fillRect(x+3,79,20,63);g.fillStyle(0xeac987).fillRect(x+17,111,3,3)}
 const items=activities.filter(a=>a.room===room.id && a.id!=='llave-buzon'); for(const a of items){ const done=!!state.answers[a.id];if (!drawLivingRoomObject(g, a.id, a.x) && !drawQuestionObject(g, a.id, a.x)) {g.fillStyle(0x704e47).fillRect(a.x-15,112,30,28);g.fillStyle(room.id==='jardin'?0x759566:0xc68b70).fillRect(a.x-12,105,24,27);g.fillStyle(0xf3d394).fillRect(a.x-7,109,14,10);} if(done) this.add.text(a.x,97,'♥',{fontSize:'10px',color:'#bf5264'}).setOrigin(.5); }
 if(room.id==='secreto'){g.fillStyle(0x725046).fillRect(210,112,48,28);g.fillStyle(0xd7a35f).fillRect(213,107,42,24);g.fillStyle(0xffe1a0).fillRect(232,115,5,8)}
 if(!this.textures.exists('hero')){const p=this.make.graphics({x:0,y:0});p.fillStyle(0x513c3d).fillRect(4,0,12,5).fillRect(2,4,16,8);p.fillStyle(0xe6ad8d).fillRect(4,5,12,8);p.fillStyle(0x513c3d).fillRect(6,8,2,2).fillRect(12,8,2,2);p.fillStyle(0xc75f68).fillRect(3,13,14,8);p.fillStyle(0x704c59).fillRect(4,21,5,4).fillRect(11,21,5,4);p.generateTexture('hero',20,25);p.destroy()}
 if(!this.textures.exists('cat')){const c=this.make.graphics({x:0,y:0});c.fillStyle(0x25252d).fillRect(3,6,15,10).fillRect(2,3,9,9).fillRect(2,0,3,5).fillRect(8,0,3,5).fillRect(5,15,3,3).fillRect(14,15,3,3).fillRect(18,5,3,9).fillRect(20,3,3,4);c.fillStyle(0xd8d595).fillRect(4,6,2,2).fillRect(8,6,2,2);c.generateTexture('cat',24,18);c.destroy()}
 this.cat=this.add.image(room.id==='exterior'?230:45,136,'cat');
 const ground=this.add.rectangle(240,151,480,8,0x795347,0);this.physics.add.existing(ground,true);this.player=this.physics.add.sprite(70,120,'hero');this.player.setCollideWorldBounds(true);this.physics.add.collider(this.player,ground);this.physics.world.setBounds(0,0,480,180);this.cameras.main.setBounds(0,0,480,180);this.cameras.main.startFollow(this.player,true,.1,.1);
 this.keys=this.input.keyboard!.addKeys('A,D,W,E,LEFT,RIGHT,UP,SPACE', false) as Record<string,Phaser.Input.Keyboard.Key>;
 this.events.once('shutdown',()=>input.clear());
 }
 update(){const locked=input.locked; const left=!locked&&(input.left||this.keys.A.isDown||this.keys.LEFT.isDown);const right=!locked&&(input.right||this.keys.D.isDown||this.keys.RIGHT.isDown);const jump=!locked&&(input.jump||this.keys.W.isDown||this.keys.UP.isDown||this.keys.SPACE.isDown);const interact=!locked&&(input.interact||this.keys.E.isDown);this.player.setVelocityX((Number(right)-Number(left))*90);if(left||right)this.player.setFlipX(left);if(jump&&!this.previousJump&&this.player.body!.touching.down){this.player.setVelocityY(-190);audio.play('jump')}if((left||right)&&this.player.body!.touching.down&&this.time.now-this.lastStep>350){audio.play('step');this.lastStep=this.time.now;}this.previousJump=jump;
 const gameState=useGame.getState();const room=gameState.room;
 if(room==='exterior'){this.cat.x=230+Math.sin(this.time.now/1500)*30;this.cat.setFlipX(Math.cos(this.time.now/1500)>0)}else if(gameState.answers['llave-buzon']){const target=this.player.x-25;this.cat.x=Phaser.Math.Linear(this.cat.x,target,0.025);this.cat.setFlipX(this.cat.x<target)}else this.cat.setVisible(false);
 const candidates=activities.filter(a=>a.room===room).map(a=>({id:a.id,x:a.x,label:a.title}));
 if(room==='exterior')candidates.push({id:'cat-note',x:this.cat.x,label:'Gatito negro'},{id:'entrance',x:355,label:'Puerta de la casa'});else candidates.push({id:'left',x:32,label:'Puerta anterior'},{id:'right',x:453,label:'Puerta siguiente'});if(room==='secreto')candidates.push({id:'diary',x:234,label:'El diario'});const closest=candidates.sort((a,b)=>Math.abs(a.x-this.player.x)-Math.abs(b.x-this.player.x))[0];const next=closest&&Math.abs(closest.x-this.player.x)<30?closest.id:'';if(next!==this.near){this.near=next;EventBus.emit('near',next?closest.label:'')}
 if(interact&&!this.previousInteract&&next){if(next==='entrance'){if(!gameState.answers['llave-buzon'])EventBus.emit('notice','La puerta esta cerrada. Quizas alguien sepa donde esta la llave.');else {audio.play('door');gameState.setRoom('sala');this.scene.restart()}}else if(next==='llave-buzon'&&!gameState.answers['pista-gato'])EventBus.emit('notice','El buzon esta cerrado. Tal vez el gatito pueda ayudarte.');else if(next==='llave-buzon'&&gameState.answers['llave-buzon'])EventBus.emit('notice','Ya encontraste la llave. La puerta de la casa te espera!');else if(next==='left'||next==='right'){const i=rooms.findIndex(r=>r.id===room)+(next==='right'?1:-1);if(i>=0&&i<rooms.length){const required=activities.filter(a=>a.required);if(rooms[i].id==='secreto'&&!required.every(a=>useGame.getState().answers[a.id]))EventBus.emit('notice','La puerta se abrira cuando completes los recuerdos de la casa.');else {audio.play('door');useGame.getState().setRoom(rooms[i].id);this.scene.restart()}}}else EventBus.emit('open',next)}this.previousInteract=interact;
 }
}
export default function StartGame(parent:string){return new Phaser.Game({type:Phaser.AUTO,parent,width:320,height:180,pixelArt:true,roundPixels:true,antialias:false,scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},physics:{default:'arcade',arcade:{gravity:{x:0,y:500},debug:false}},scene:[House]})}


