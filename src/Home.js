import { Component } from "react";
import { Outlet, Link } from "react-router-dom";
import "./App.css";

class Home extends Component {
  componentDidMount() {
    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/login";
      return;
    }
  }

  handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };
  render() {
    return (
      <div>
        <div className="navbar">
          <h3 className="logo">Data Nilai</h3>

          <div className="nav-links">
            <div className="menu">
                <Link to="/home/kategori">Kategori</Link>
                <Link to="/home/alat">Alat</Link>
                <Link to="/home/peminjaman">Peminjaman</Link>
              </div>
          </div>
          <button className="logout-btn" onClick={this.handleLogout}>
            Logout
          </button>
        </div>

        <div className="content">
          <Outlet />
        </div>
      </div>
    );
  }
}

export default Home;