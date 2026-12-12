export const personalization = { title: 'Nuestro pequeno mundo', subtitle: 'Una pequena aventura para ti', creator: 'Con amor', partner: 'Para ti', diary: 'Nuestro diario', intro: 'Bienvenida a nuestro pequeno mundo. En esta casa se esconden pequenos recuerdos, preguntas y cosas que quizas nunca nos hemos preguntado. Explora cada rincon, descubre sus secretos y deja un pedacito de ti en cada habitacion. Al final encontraras algo muy especial.', final: 'Cada pequeno rincon de esta casa guarda algo de ti. Gracias por recorrerla y dejar tus pensamientos en cada lugar. Este diario es un pedacito de nuestra historia. Y lo mas bonito es que todavia nos quedan muchas paginas por escribir.' };
export type Activity = { id:string; room:string; title:string; question:string; x:number; type?:'puzzle'|'letter'|'multiple-choice'; options?:string[]; answer?:string; hint?:string; required:boolean };
export const rooms = [
 {id:'exterior', name:'El exterior', chapter:'El comienzo', color:0xa9cfbd},
 {id:'sala', name:'La sala', chapter:'Nuestros recuerdos', color:0xe9c9ac},
 {id:'cocina', name:'La cocina', chapter:'Las pequenas cosas', color:0xf0d8b5},
 {id:'dormitorio', name:'El dormitorio', chapter:'Lo que sentimos', color:0xdcc5c9},
 {id:'estudio', name:'El estudio', chapter:'Lo que imaginamos', color:0xcac9b5},
 {id:'jardin', name:'El jardin', chapter:'Nuestros suenos', color:0xb3d1b3},
 {id:'secreto', name:'La habitacion secreta', chapter:'Nuestro futuro', color:0xc7b8d2},
];
export const activities: Activity[] = [
{id:'album',room:'sala',title:'Album de fotografias',question:'¿Cual es tu recuerdo favorito de nosotros?',x:145,required:true},
{id:'sofa',room:'sala',title:'El sofa',question:'¿Como seria una tarde perfecta juntos?',x:260,required:true},
{id:'taza',room:'cocina',title:'Una taza de cafe',question:'¿Que pequeno momento cotidiano disfrutas mas conmigo?',x:145,required:true},
{id:'refri',room:'cocina',title:'El refrigerador',question:'Si pudieramos preparar cualquier comida juntos, ¿cual elegirias?',x:270,required:true},
{id:'almohada',room:'dormitorio',title:'La almohada',question:'¿Que es lo que mas te hace sentir querida?',x:145,required:true},
{id:'carta',room:'dormitorio',title:'Una carta escondida',question:'¿Hay algo que siempre hayas querido decirme?',x:270,required:true},
{id:'libro',room:'estudio',title:'Un libro',question:'¿Que cosa nueva te gustaria que aprendieramos juntos?',x:145,required:true},
{id:'ordenador',room:'estudio',title:'La computadora',question:'¿Que cancion te recuerda a nosotros y por que?',x:270,required:true},
{id:'flores',room:'jardin',title:'Las flores',question:'¿Que sueno te gustaria cumplir conmigo?',x:145,required:true},
{id:'banco',room:'jardin',title:'El banco',question:'¿Como imaginas nuestra vida dentro de algunos anos?',x:270,required:true},
{id:'llave-buzon',room:'exterior',title:'El buzon',question:'Recuerdas el primer regalo que te di cuando nos conocimos?',answer:'galleta',options:['Una flor','Una galleta','Un peluche','Una carta'],type:'multiple-choice',x:175,required:false},
{id:'nota',room:'estudio',title:'Una nota escondida',question:'En los dias pequenos tambien se escriben las historias mas bonitas.',type:'letter',x:350,required:false},
];
