import React from 'react'


const Header = () => {
  return (
    
    <>

    <header class="header_section">
      <div class="container">
        <nav class="navbar navbar-expand-lg custom_nav-container ">
          <a class="navbar-brand" href="index.html">
            <img src="images/logo.png" alt=""/>
            <p style={{color:"#d3c8c8"}}>patel</p>
            <span>
              Adward
            </span>
          </a>
          <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>

          <div class="collapse navbar-collapse" id="navbarSupportedContent">
            <div class="d-flex ml-auto flex-column flex-lg-row align-items-center">
              <ul class="navbar-nav  ">
                <li class="nav-item active">
                  <a class="nav-link" href="/"> Home <span class="sr-only">(current)</span></a>
                </li>
                <li class="nav-item ">
                  <a class="nav-link" href="/about"> About </a>
                </li>

                <li class="nav-item ">
                  <a class="nav-link" href="/about"> Teacher </a>
                </li>

                <li class="nav-item">
                  <a class="nav-link" href="/contact"> vehicle </a>
                </li>

                <li class="nav-item">
                  <a class="nav-link" href="/help">Contact Us</a>
                </li>

              </ul>
              <form class="form-inline my-2 my-lg-0 ml-0 ml-lg-4 mb-3 mb-lg-0">
                <button class="btn  my-2 my-sm-0 nav_search-btn" type="submit"></button>
              </form>
            </div>
            </div>
              
                <div class="dropdown" style={{Boder:"none"}}>
  <button type="button" id="dropdownMenuButton" data-toggle="dropdown"  >
     <a class="nav-link" href="contact.html" style={{color:"#040404"}}>
                  <i class="fa fa-user" aria-hidden="true"></i></a>
  </button>
  <div class="dropdown-menu" aria-labelledby="dropdownMenuButton">
    <a class="dropdown-item" href="/login">LOGIN</a>
    <a class="dropdown-item" href="#">Another action</a>
    <a class="dropdown-item" href="#">Something else here</a>
  </div>
</div>
                
        </nav>
      </div>
 
    </header>
    
 
</>
  )
}

export default Header