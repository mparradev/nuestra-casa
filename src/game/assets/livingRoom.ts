import type { GameObjects } from 'phaser';

// Furniture is drawn in whole pixels at the game's native resolution.
export function drawLivingRoomObject(g: GameObjects.Graphics, id: string, x: number): boolean {
 if (id === 'album') {
  // Wooden bookcase with shelves, books, and a photo album on display.
  g.fillStyle(0x69483e).fillRect(x-23, 87, 46, 55);
  g.fillStyle(0xa97558).fillRect(x-20, 90, 40, 49);
  g.fillStyle(0x765044).fillRect(x-17, 93, 34, 17).fillRect(x-17, 114, 34, 19);
  g.fillStyle(0xd2a777).fillRect(x-20, 110, 40, 4).fillRect(x-20, 133, 40, 4);
  g.fillStyle(0xb76362).fillRect(x-14, 98, 4, 12);
  g.fillStyle(0xe1c080).fillRect(x-9, 96, 4, 14);
  g.fillStyle(0x7c9a86).fillRect(x-4, 100, 4, 10);
  g.fillStyle(0xe8cfaa).fillRect(x+3, 95, 12, 13);
  g.fillStyle(0x9ec1b5).fillRect(x+5, 97, 8, 8);
  g.fillStyle(0xd58d7e).fillRect(x+7, 100, 4, 3);
  g.fillStyle(0x557b78).fillRect(x-14, 119, 18, 12);
  g.fillStyle(0xead2a7).fillRect(x-12, 121, 14, 8);
  g.fillStyle(0xc98077).fillRect(x-8, 123, 5, 4);
  g.fillStyle(0xd49a76).fillRect(x+8, 120, 6, 11);
  return true;
 }
 if (id === 'sofa') {
  // Separate back cushions, arms, seat, piping and wooden feet.
  g.fillStyle(0x69483e).fillRect(x-34, 106, 68, 31).fillRect(x-29, 137, 6, 5).fillRect(x+23, 137, 6, 5);
  g.fillStyle(0x9d5d5b).fillRect(x-30, 101, 60, 27);
  g.fillStyle(0xc98578).fillRect(x-27, 104, 25, 19).fillRect(x+2, 104, 25, 19);
  g.fillStyle(0xe0a596).fillRect(x-25, 106, 21, 2).fillRect(x+4, 106, 21, 2);
  g.fillStyle(0x7e4d4b).fillRect(x-32, 120, 64, 17);
  g.fillStyle(0xb86e68).fillRect(x-28, 121, 56, 12);
  g.fillStyle(0xd99788).fillRect(x-26, 121, 52, 3);
  g.fillStyle(0x9d5d5b).fillRect(x-35, 115, 8, 21).fillRect(x+27, 115, 8, 21);
  g.fillStyle(0xd08b7d).fillRect(x-33, 117, 5, 3).fillRect(x+28, 117, 5, 3);
  g.fillStyle(0xe8cfaa).fillRect(x-19, 109, 9, 10);
  g.fillStyle(0xc98f85).fillRect(x-17, 111, 5, 6);
  return true;
 }
 return false;
}
