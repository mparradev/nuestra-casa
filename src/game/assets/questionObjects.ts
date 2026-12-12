import type { GameObjects } from 'phaser';

/** Draw an original, recognizable pixel-art object at its interaction point. */
export function drawQuestionObject(g: GameObjects.Graphics, id: string, x: number): boolean {
 switch (id) {
  case 'taza':
   // A steaming cup on a small wooden table.
   g.fillStyle(0x6e4c41).fillRect(x-27,119,54,5).fillRect(x-22,124,4,18).fillRect(x+18,124,4,18);
   g.fillStyle(0xc28c69).fillRect(x-25,117,50,4);
   g.fillStyle(0xeee2ca).fillRect(x-8,104,15,12).fillRect(x+7,106,5,7);
   g.fillStyle(0x8a5b4b).fillRect(x-6,105,11,2).fillRect(x+9,108,2,3);
   g.fillStyle(0xffffff,0.7).fillRect(x-5,97,2,4).fillRect(x+1,94,2,6);
   return true;
  case 'refri':
   g.fillStyle(0x6c5b51).fillRect(x-18,73,36,69);
   g.fillStyle(0xe8e0cb).fillRect(x-16,75,32,64);
   g.fillStyle(0xc8c8b8).fillRect(x-15,101,30,3).fillRect(x-11,82,3,12).fillRect(x-11,108,3,12);
   g.fillStyle(0xf2b6a1).fillRect(x+3,83,6,6);g.fillStyle(0x93b8a7).fillRect(x+3,91,7,4);
   return true;
  case 'almohada':
   // A pillow resting on a bed, with bedding and wooden legs.
   g.fillStyle(0x684b43).fillRect(x-32,105,5,37).fillRect(x+27,117,5,25).fillRect(x-29,132,58,5);
   g.fillStyle(0xe8d6c1).fillRect(x-28,112,55,18);
   g.fillStyle(0xc78e8e).fillRect(x-5,115,32,17).fillRect(x-26,128,53,4);
   g.fillStyle(0xa96f73).fillRect(x-5,115,3,15);
   g.fillStyle(0xfff3dc).fillRect(x-25,107,20,10);g.fillStyle(0xd9c5b2).fillRect(x-23,115,17,2);
   return true;
  case 'carta':
   // Letter resting on a bedside table.
   g.fillStyle(0x704d40).fillRect(x-20,120,40,4).fillRect(x-16,124,4,18).fillRect(x+12,124,4,18);
   g.fillStyle(0xb78460).fillRect(x-18,118,36,4);
   g.fillStyle(0xeee0bf).fillRect(x-13,107,26,10);
   g.fillStyle(0xc8a589).fillRect(x-11,109,3,2).fillRect(x-8,111,4,2).fillRect(x-4,113,8,2).fillRect(x+4,111,4,2).fillRect(x+8,109,3,2);
   g.fillStyle(0xbe6e71).fillRect(x-2,112,4,3);
   return true;
  case 'libro':
   g.fillStyle(0x704d40).fillRect(x-23,121,46,4).fillRect(x-19,125,4,17).fillRect(x+15,125,4,17);
   g.fillStyle(0xb78160).fillRect(x-21,119,42,3);
   g.fillStyle(0x76504b).fillRect(x-16,108,32,11);
   g.fillStyle(0xf1dfbd).fillRect(x-14,109,13,8).fillRect(x+1,109,13,8);
   g.fillStyle(0xcab49a).fillRect(x-1,109,2,9).fillRect(x-12,111,8,1).fillRect(x+4,111,8,1).fillRect(x-12,114,8,1).fillRect(x+4,114,8,1);
   return true;
  case 'ordenador':
   g.fillStyle(0x704d40).fillRect(x-30,121,60,4).fillRect(x-26,125,4,17).fillRect(x+22,125,4,17);
   g.fillStyle(0xb78160).fillRect(x-28,119,56,3);
   g.fillStyle(0x4d5054).fillRect(x-18,91,36,23).fillRect(x-3,114,6,4).fillRect(x-9,118,18,2);
   g.fillStyle(0x94bdb6).fillRect(x-15,94,30,17);g.fillStyle(0xdde2c9).fillRect(x-12,97,18,2).fillRect(x-12,101,12,2);
   g.fillStyle(0xe4d5bc).fillRect(x+12,116,11,3);
   return true;
  case 'flores':
   g.fillStyle(0x815b46).fillRect(x-20,129,40,5).fillRect(x-16,134,32,8);
   g.fillStyle(0x4f8459).fillRect(x-13,112,2,18).fillRect(x,105,2,24).fillRect(x+12,113,2,16).fillRect(x-18,121,8,3).fillRect(x+2,116,8,3);
   g.fillStyle(0xeaa69d).fillRect(x-16,108,8,6).fillRect(x-14,106,4,10);
   g.fillStyle(0xf4da99).fillRect(x-3,102,8,6).fillRect(x-1,100,4,10);
   g.fillStyle(0xd8919b).fillRect(x+9,109,8,6).fillRect(x+11,107,4,10);
   g.fillStyle(0xffe9ad).fillRect(x-13,110,2,2).fillRect(x,104,2,2).fillRect(x+12,111,2,2);
   return true;
  case 'banco':
   g.fillStyle(0x684b3e).fillRect(x-27,105,54,27).fillRect(x-23,132,5,10).fillRect(x+18,132,5,10);
   g.fillStyle(0xbb8863).fillRect(x-24,108,48,5).fillRect(x-24,116,48,5).fillRect(x-29,125,58,5);
   g.fillStyle(0xd3a37d).fillRect(x-22,108,44,2).fillRect(x-27,125,54,2);
   g.fillStyle(0x705344).fillRect(x-25,110,3,16).fillRect(x+22,110,3,16);
   return true;
  case 'nota':
   g.fillStyle(0x755446).fillRect(x-14,113,28,29);g.fillStyle(0xb88a68).fillRect(x-12,115,24,24);
   g.fillStyle(0xf2e2bd).fillRect(x-9,101,18,15);g.fillStyle(0xb6957f).fillRect(x-6,105,12,1).fillRect(x-6,108,10,1).fillRect(x-6,111,8,1);
   return true;
  default: return false;
 }
}
