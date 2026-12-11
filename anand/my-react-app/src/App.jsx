// import "./App.css";
// import Home from "./components/Home";
// import About from "./components/About";
// import Info from "./components/Infoo";

// function App() {
//   return (
//     <div>
//       <Home />
//       <About />
//       <Info mobile="Iphone" Brand="17'series" Model= "2027" Price ="80,000" manu="India"/>
//     </div>
//   );
// }

// export default App;




// function App() {
//   return (
//     <div name="website" className="website">
//       {/* Top Contact & Social Bar */}
//       <div className="info-box">
//         <div className="contact-details">
//           <p>
//             <img src="https://www.svgrepo.com/show/528456/phone.svg" alt="ph-i" />
//             <span>ph :</span> 9876543201
//           </p>
//           <p>
//             <img src="https://www.svgrepo.com/show/522169/mail.svg" alt="mail-i" />
//             <span>mail :</span> sanjith@gmail.com
//           </p>
//         </div>

//         <div className="icon-group">
//           <img src="https://www.svgrepo.com/show/509923/facebook.svg" alt="fb" />
//           <img src="https://www.svgrepo.com/show/509274/twitter.svg" alt="twitter" />
//           <img src="https://www.svgrepo.com/show/509967/github.svg" alt="gh" />
//         </div>
//       </div>

//       {/* Main Navigation Bar */}
//       <div name="root" className="root">
//         <div name="m-bar" className="m-bar">
//           <ul>
//             <li>home</li>
//             <li>about</li>
//             <li>service</li>
//             <li>blog</li>
//             <li>contact</li>
//           </ul>
//         </div>
//       </div>
//     </div>
//   );
// }


// import{ useState } from "react";

// function App() {
//   const[count, setCount] = useState(0);
//   return (
//     <div>
//       <h1>Counter : {count}</h1>

//       <button onClick={() => setCount(count +1)}>Increment</button>
//       <button onClick={() => setCount(count -1)}>Decrement</button>
//       <button onClick={() => setCount(0)}>Reset</button>
//     </div>
//   );
// }

// export default App;

// import React, { useState } from "react";

// function App() {
//   const [color, setColor] = useState("white");

//   return (
//     <div style={{ backgroundColor: color, padding: "50px" }}>
//       <h1>Color Changing Application</h1>

//       <button onClick={() => setColor("red")}>Red</button>
//       <button onClick={() => setColor("blue")}>Blue</button>
//       <button onClick={() => setColor("green")}>Green</button>

//     </div>
//   );
// }

// export default App;

// import { useState } from "react";

// function App() {
//   const [show, setShow] = useState(false);

//   return (
//     <div>
//       <input type={show ? "text" : "password"} 
//         placeholder="enter password" />
//       <button onClick={() => setShow(!show)}>
//         {show ? "Hide" : "Show"}
//       </button>
//     </div>
//   );
// }

// export default App;

// import { useState } from "react";

// function App() {
//   const [name, setName] = useState("");

//   return (
//     <div>
//       <h2>onChange example</h2>
//       <input type="text" onChange={(e) => {setName(e.target.value)}}   placeholder="Type your name"/>
//       <p>Hello, {name}!</p>
//     </div>
//   );
// }

// export default App;

// import { useState } from "react";

// function App() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [regNO, setRegNo] = useState("");

//   return (
//     <div>
//       <h2>Registration form</h2>
//       <input type="text" onChange={(e) => {setName(e.target.value)}} placeholder="Name" />
//       <br />
//       <input type="email" onChange={(e) => {setEmail(e.target.value)}} placeholder="Email" />
//       <br />
//       <input type="number" onChange={(e) => {setRegNo(e.target.value)}} placeholder="Regno" />
//       <br />
//       <p>Name: {name}</p>
//       <p>Email: {email}</p>
//       <p>RegNo : {regNO}</p>
//     </div>
//   );
// }

// export default App;

// import { useState } from "react";

// function App() {
//   function handleSubmit(e){
//     e.preventDefault();
//     alert("form submitted successfully");
//   }
//   return(
//     <form onSubmit={handleSubmit}>
//       <input type="text" placeholder="enter name"/>
//       <button type="submit">Submit</button>
//     </form>
//   )
// }

// export default App;

// import React, { useState, useEffect } from "react";

// function App() {
//   const [cart, setCart] = useState([]);
//   const fruits = ["Apple", "Banana", "Orange"];
//   const limit = 5;

//   useEffect(() => {
//     document.title = "Cart: " + cart.length;
//   }, [cart]);

//   const add = (item) => {
//     if (cart.filter((x) => x === item).length < limit) setCart([...cart, item]);
//   };
//   const remove = (item) => {
//     const i = cart.indexOf(item);
//     if (i > -1) setCart(cart.filter((_, index) => index !== i));
//   };

//   return (
//     <div>
//       <h2>Cart Items : {cart.length}</h2>

//       {fruits.map((fruit) => (
//         <div key={fruit}>
//           <p>Fresh {fruit} and good Quality (Max {limit})</p>
//           <button onClick={() => add(fruit)}>+</button>
//           <button onClick={() => remove(fruit)}>-</button>
//         </div>
//       ))}

//       <h3>My Cart:</h3>
//       <p>{cart.join(", ")}</p>
//     </div>
//   );
// }

// export default App;

// import React, { useState, useEffect } from "react";

// function App() {
//   const isLoggedIn = true;

//   if(isLoggedIn){
//     return <h2>Welcome User!</h2>;
//   } else {
//     return <h2>Please Login</h2>
//   }
// }

// export default App;

// display discount based on purchase amount amount >= 5000 20% ,3000 10%,1000 5%, below 1000 no discount (conditional rendering)

// import React, { useState } from "react";

// function App() {
//   const [marks, setMarks] = useState("");

//   const getResult = () => {
//     if (marks === "") { return "Enter marks to see result";}
//     else if (marks >= 90) { return "Grade A";}
//     else if (marks >= 75) { return "Grade B";}
//     else if (marks >= 50) { return "Grade C";}
//     else { return "Fail";}
//   };

//   return (
//     <div>
//       <h2>Student Result</h2>
//       <input type="number" placeholder="Enter marks (0-100)"value={marks} onChange={(e) => setMarks(e.target.value)}/>
//       <h3>Result: {getResult()}</h3>
//     </div>
//   );
// }

// export default App;

// import React, { useState } from "react";

// function App() {
//   const [amount, setAmount] = useState("");
//   const getDiscount = (price) => {
//     if (price >= 5000) return 20;
//     if (price >= 3000) return 10;
//     if (price >= 1000) return 5;
//     return 0;
//   };

//   const price = Number(amount) || 0;
//   const discountPercent = getDiscount(price);
//   const discountAmount = (price * discountPercent) / 100;
//   const finalPrice = price - discountAmount;

//   return (
//     <div>
//       <h2>Discount Calculator</h2>
//       <input type="number"placeholder="Enter purchase amount ($)"value={amount} onChange={(e) => setAmount(e.target.value)}/>
//       {amount === "" ? (
//         <p>Enter purchase amount</p>
//       ) : (
//         <div>
//           <p>
//             Discount: {discountPercent > 0 ? `${discountPercent}% ($${discountAmount})` : "No Discount"}
//           </p>
//           <h3>Final Price: ${finalPrice}</h3>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;

// import React, { useState } from "react";

// function App() {
//   const [pass,setPass] = useState("");

// }

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contactt";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> |
        <Link to="/about">About</Link> |
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
