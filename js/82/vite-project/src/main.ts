import './style.css';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>HELLO WORLD</div>
`;


function add(x: string | number, y: string | number): void {
  if (typeof x === 'number' && typeof y === 'number') {
    console.log(`${x} + ${y} = ${x + y}`);
  } else if (typeof x === 'string' && typeof y === 'string') {
    console.log(`${x} ${y}`);
  } else {
    console.log('not valid');
  }
}

let hello: string = 'hi';
let name: string = 'Donald';
let num1: number = 7;
let num2: number = 6;
add(hello, name);
add(num1, num2);

interface Plane { color: string, model: string, speed: number };

function describe(plane: Plane): void {
  console.log(`The ${plane.color} ${plane.model} plane flies at ${plane.speed} miles per hour`);
}

const nitro: Plane = {
  color: 'red',
  model: '3jh530',
  speed: 5590
};

describe(nitro);

class Person {
  first: string;
  last: string;
  age: number;
  school: string;
  constructor(first: string, last: string, age: number, school: string) {
    this.first = first;
    this.last = last;
    this.age = age;
    this.school = school;
  }
  introduce(): void {
    console.log(`Hi, I'm ${this.first} ${this.last} and I go to ${this.school}.`)
  }
}

const student = new Person('Donald', 'Duck', 32, 'Lakewood High School');
student.introduce();

