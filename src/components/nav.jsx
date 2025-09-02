import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { Link } from "react-router-dom"
import { faShoppingCart } from "@fortawesome/free-solid-svg-icons/faShoppingCart"
export const Nav=()=>{
    return(
        <div className="navbar navbar-dark bg-dark navbar-expand-lg">
            <div className="container">
                <a className="navbar-brand">hasam codding</a>
                <ul className="navbar-nav">
                    <li className="nav-item">
                        <Link to="/" className="nav-link">Shop</Link>
                    </li>
                    <li className="nav-item">
                        <Link to="/card" className="nav-link">
                            <FontAwesomeIcon icon={faShoppingCart}/>
                        </Link>
                        
                    </li>
                    

                </ul>
            </div>

        </div>
    )
}