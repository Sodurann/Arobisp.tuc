import { useState } from "react";

export default function Header() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">
          Navbar
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarTogglerDemo02"
          aria-controls="navbarTogglerDemo02"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarTogglerDemo02">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link" href="#">
                INICIO
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                AGENDA
              </a>
            </li>
            <li class="nav-item dropdown">
              <a
                class="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
              > PROFESORADOS              </a>
              <ul class="dropdown-menu">
                <li>
                  <a class="dropdown-item" href="#">
                    FILOSOFIA
                  </a>
                </li>
                <li>
                  <a class="dropdown-item" href="#">
                    CIENCIAS SAGRADAS
                  </a>
                </li>
              </ul>
            </li>
            <li className="nav-item">
              <a className="nav-link">SOBRE NOSOTROS</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
