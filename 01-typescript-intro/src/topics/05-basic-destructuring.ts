
interface AudioPlayer {
    audioVolume: number;
    songDuration: number;
    song: string;
    details: Details;
}

interface Details {
    author: string;
    year: number;
}

const audioPlayer: AudioPlayer ={
    audioVolume: 90,
    songDuration: 36,
    song: "Mess",
    details: {
        author: "Ed Sheeran",
        year: 2015
    }
};

const song = 'New Song';
const {
    song: otherSong,
    songDuration: duration,
    // details
} = audioPlayer;

// const { author } = details;
// const { year } = details;
const {details: { author, year}} = audioPlayer;


console.log('Song: ', song)
console.log('Song: ', otherSong);
console.log('Duration: ', duration);
console.log('Author: ', author);
console.log('Year: ', year);

const dbz: string [] = ['Goku', 'Vegeta', 'Trunks'];
const [p1, p2, trunks = 'Not Found']: string[] = ['Goku', 'Vegeta']
// const trunks = dbz[3] || 'No hay personaje';

console.error('Personaje 3: ', trunks);
console.log('Personaje 3: ', dbz[3] || 'Personaje no encontrado');
console.log('El Personaje 3: ', trunks);
console.log('El Personaje 2: ', p2);
console.log('El Personaje 1: ', p1);






export{};