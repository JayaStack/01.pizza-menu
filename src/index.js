import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];

function App() {
  return (
    <div className="container">
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}
function Header() {
  // const style = { color: "red", fontSize: "48px", textTransform: "uppercase" };
  return (
    <header className="header">
      <h1>Fast React Pizza co.</h1>
    </header>
  );
}
function Menu() {
  const pizzas = pizzaData;
  // const pizzas = [];
  const NumPizzs = pizzas.length;
  return (
    <main className="menu">
      <h2>Pizza Menu</h2>

      {NumPizzs > 0 ? (
        <>
          <p>
            Authentic Italian cuisine. 6 creative dishes to hoose from. All from
            our stone oven. all organic, all delicious.
          </p>
          <ul className="pizzas">
            {pizzaData.map((pizza) => (
              <Pizza pizzobj={pizza} />
            ))}
          </ul>
        </>
      ) : (
        <p>We'r Currently working on Our Menu</p>
      )}
      {/* <Pizza
        name="Pizza Spinaci"
        ingredients="Tomato, mozarella, spinach, and ricotta cheese"
        photoName="pizzas\spinaci.jpg"
        price={16}
      />
      <Pizza
        name="Pizza Funghi"
        ingredients="Tomato, mozarella, mushrooms, and onion"
        photoName="pizzas/funghi.jpg"
        price={12}
      /> */}
    </main>
  );
}

function Pizza({ pizzobj }) {
  // if (pizzobj.soldOut) return null;
  return (
    <li className={`pizza ${pizzobj.soldOut ? "sold-out" : ""}`}>
      <div>
        <img src={pizzobj.photoName} alt={pizzobj.name} />
      </div>
      <div>
        <h3>{pizzobj.name}</h3>
        <p>{pizzobj.ingredients}</p>
        <span>{pizzobj.soldOut ? "Sold Out" : pizzobj.price}</span>
      </div>
    </li>
  );
}
function Footer() {
  const Time = new Date().getHours();
  const openTime = 8;
  const ClosingTime = 22;
  const isOpen = Time >= openTime && Time <= ClosingTime;
  console.log(isOpen);

  if (!isOpen)
    return (
      <p>
        We'r Happy to welcome you Between {openTime}:00. and {ClosingTime}:00.
      </p>
    );

  return (
    <footer className="footer">
      {isOpen ? (
        <Order closetime={ClosingTime} openTime={openTime} />
      ) : (
        <p>
          We'r Happy to welcome you Between {openTime}:00. and {ClosingTime}:00.
        </p>
      )}
    </footer>
  );
}

function Order({ closetime, openTime }) {
  return (
    <div className="order">
      <p>
        we'r Open From {openTime}:00 Until {closetime}:00. Come visit us or
        Order Online
      </p>
      <button className="btn">Order</button>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
