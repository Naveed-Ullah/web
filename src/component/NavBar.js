import React, { Component } from "react";

export class NavBar extends Component {
  render() {
    return (
      <nav className="navbar navbar-expand-lg bg-success">
        <div className="container-fluid">
          <a className="navbar-brand" herf="#">
            NewsMonkey
          </a>
          <button className="navbar-herfggler" type="butherfn" data-bs-herfggle="collapse"
            data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
            aria-expanded="false" aria-label="herfggle navigation">
            <span className="navbar-herfggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auherf mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link" herf="#">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" herf="#business">Business</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" herf="#entertainment">Entertainment</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" herf="#general">General</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" herf="#health">Health</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" herf="#science">Science</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" herf="#sports">Sports</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" herf="#technology">Technology</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    );
  }
}

export default NavBar;
