import styled from "styled-components"

import { Link } from "react-router-dom"
import image from '../assets/main.svg'
import Logo from "../component/Logo"

const Landing = () => {
  return (
    <Wrapper >
      <nav>
       <Logo/>
      </nav>
      <div  className="container page">
      
        <div className="info">
         <h1>Job <span>Cracking</span> App</h1>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Consectetur, voluptas!</p>
           <Link to="/register" className="btn register-link">Regsiter</Link>
        <Link to="/Login" className="btn">Login</Link>
        </div>
       
   
        <img src={image} alt="" className="img main-img" />
      </div>

    </Wrapper>
  )
}

const Wrapper = styled.section`
  nav {
    width: var(--fluid-width);
    max-width: var(--max-width);
    margin: 0 auto;
    height: var(--nav-height);
    display: flex;
    align-items: center;
  }

  .rigth {
  align-items: right;
  }

  .page {
    min-height: calc(100vh - var(--nav-height));
    display: grid;
    align-items: center;
    margin-top: -3rem;
  }

  h1 {
    font-weight: 700;
    margin-bottom: 1.5rem;

    span {
      color: var(--primary-500);
    }
  }

  p {
    line-height: 2;
    color: var(--text-secondary-color);
    margin-bottom: 1.5rem;
    max-width: 35em;
  }

  .register-link {
    margin-right: 1rem;
  }

  .main-img {
    display: none;
  }

  .btn {
    padding: 0.75rem 1rem;
  }

  @media (min-width: 992px) {
  .page {
    grid-template-columns: 1fr 1fr;
    column-gap: 3rem;
  }

  .main-img {
    display: block;
    justify-self: end;
  }
}
`;


export default Landing