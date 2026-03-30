import { use } from "react";
import { UserType } from "./types";

export default function Home() {

  // let name: string;
  // let isMarried: boolean;
  // let students: string[];
  // const nums: Array<number> = [1, 2, 3, 4, 5];
  // let age: number;
  // let person: { name: string; age: number; isStudent: boolean };


  const user:UserType = {
    firstName: "John",
    lastName: "Doe",
    age: 30,
    isMarried: false,
    middleName: "Michael",
    courses: ["Math", "Science", "History"]

  };
  user.firstName = "Jane"; // Valid
  user.lastName = "Smith"; // Valid
  user.age = 25; // Valid
  user.isMarried = true; // Valid
  user.middleName = "Elizabeth"; // Valid
  user.courses?.push("English"); // Valid, using optional chaining



  const Users:UserType[] = [
    {
      firstName: "Alice",
      lastName: "Johnson",
      isMarried: false,

      
    },
    {
      firstName: "Bob",
      lastName: "Smith",
      age: 28,
      isMarried: true,
    },
  ];


  return (
    <div className="text-2xl font-bold text-center mt-10 text-pink-700">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus mollitia provident ipsam officiis quis suscipit esse qui sit quibusdam. Nesciunt necessitatibus molestias, aut officia excepturi, cum voluptatem nostrum ut incidunt aliquid veritatis minus ea ullam ad qui beatae aliquam consequatur eos accusantium reiciendis? Vero recusandae ea laboriosam, eum voluptatum ut?




      <ul className="mx-auto my-20 w-fit">
        <li className="list-decimal text-green-700">Home</li>
        <li className="list-decimal text-green-700">About</li>
        <li className="list-decimal text-green-700">Contact</li>
        <li className="list-decimal text-green-700">Services</li>
        <li className="list-decimal text-green-700">Blog</li>
      </ul>




      <div className="grid grid-cols-12 ">
        <div className="h-60 bg-amber-300"></div>
        <div className="h-60 bg-green-300 col-span-2" ></div>
        <div className="h-60 bg-blue-300 grid-start-6"></div>
        <div className="h-60 bg-emerald-300 col-span-2" ></div>
      </div>


      <div className="grid grid-cols-3 py-24 px-6 md:px-20 mx-auto">

  <div className="h-120 bg-white col-span-2"></div>

  <div className="h-120 bg-blue-500 col-span-1"></div>

</div>
      
    </div>

      
    
    
  );
}
