import { useRouteError, Link } from "react-router-dom"
import image from '../assets/not-found.svg'
import styled from "styled-components";

const Error = () => {

    const error = useRouteError();

    if(error.status === 404) {
      return (
        <Wrapper> 
      <img src={image} alt="not fount" />
      <h2>Page Not Found</h2>
      <p>Oops! The page you are looking for does not exist.</p>
      <Link  to="/">Go Back to Home</Link>
    </Wrapper>
      )
    }
    
}

const Wrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    img {
    width: 50%
    }

    h2 {
    margin-top: 1rem;
    margin-bottom: 0.5rem;
    }
    p {
      margin-top: 0.5rem;
    }
  

  
    a {
  color: var(--primary-500);
  text-decoration: underline;
  margin-top: 1rem; 
  text-transform: capitalize;
}
    `

export default Error