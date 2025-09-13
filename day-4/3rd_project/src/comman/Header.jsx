import {Link} from "react-router";
export default function Header() {
  return (
    <>
      <header>
        <nav>
            <ul>
              <Link to={"/"}>  <li>Home</li> </Link>
              <Link to={"/about"}> <li>About</li> </Link>
              <Link to={"/Gallary"}> <li>Gallary</li> </Link>
               <Link to={"/contact"}> <li>Contact</li> </Link>  
               <Link></Link>
            </ul>
        </nav>
      </header>
    </>
  )
}
