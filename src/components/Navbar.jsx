import { Link } from "react-router-dom";
export function Navbar() {
  return (
    <>
      <h1>Finity</h1>
      <Link to="/">Dashboard</Link>
      <Link to="/transactions">Transactions</Link>
    </>
  );
}

export default Navbar;