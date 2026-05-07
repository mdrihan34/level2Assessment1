const filterEvenNumbers = <T extends number>(item: T[])    =>{
  const newArray : number[] = []
  item.forEach((num) =>{
   if(num % 2 ===0){
     newArray.push(num)
   }

  })
  return newArray
}

const reverseString = (text: string) : string=>{
    const createArray = text.split('')
     
    const createString =createArray.reverse()
    return createString.join('')
} 
type StringOrNumber = string | number;
const checkType  =(num: StringOrNumber): string | number=>{
   if(typeof num === 'string'){
    return "String"
   } else if(typeof num === 'number'){
    return "Number"
   } else{
    return 'input is invalid'
   }
}
type User = {
     id: number;
     name: string;
     age: number
}
const getProperty = <T, Y extends keyof T>(obj: T, key:Y)=>{
    return obj[key]
}
const user = { id: 1, name: "John Doe", age: 21 };


interface Book{
    title: string;
    author: string;
    publishedYear: number;
}
const toggleReadStatus= (myBook: Book) =>{
    const addBook ={
        ...myBook,
        isRead : true
    }
    return addBook
}
const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };
class Person {
    name: string;
    age: number;
    constructor(name: string, age: number){
        this.name = name;
        this.age = age
    }
    getDetails(){
    return `Name:${this.name}, Age:${this.age}`
    }

}
class Student extends Person{
     grade: string;
     constructor(name: string, age: number, grade: string){
        super(name,age)
        this.grade = grade
     }
       getDetails(){
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`
    }
}
const student = new Student("Alice", 20, "A");
student.getDetails();


const getIntersection  = <T extends number>(item: T[], item2: T[])    =>{

  const singleArray : number [] = item.filter(num => item2.includes(num))

   return singleArray
}














