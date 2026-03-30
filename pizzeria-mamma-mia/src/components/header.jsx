import headerImg from "../assets/img/header.jpg";

const Header = () => {
  return (
    <header 
      className="header-container text-white text-center d-flex flex-column justify-content-center align-items-center" 
      style={{ 
        // CAMBIO: Usamos backticks `` en lugar de comillas simples ''
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${headerImg})`,
        height: '30vh',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <h1 className="display-4 fw-bold">¡Pizzería Mamma Mia!</h1>
      <p className="lead">¡Tenemos las mejores pizzas que podrás encontrar!</p>
      <hr className="my-2 w-50 border-light" />
    </header>
  );
};

export default Header;