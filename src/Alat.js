import { Component } from "react";
import axios from "axios";
import "./App.css";
import { Link } from "react-router-dom";

class Alat extends Component {
  state = {
    data: [],
    kategori: [],
    nama_alat: "",
    kategori_id: "",
    stok: "",
    editId: null,
    showForm: false,
  };

  componentDidMount() {
    this.getData();
    this.getKategori();
  }

  getData = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/alat", {
        headers: { Authorization: `Bearer ${token}` },
      });
      this.setState({ data: res.data.data.alat || [] });
    } catch (err) {
      console.log(err);
    }
  };

  getKategori = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/kategori", {
        headers: { Authorization: `Bearer ${token}` },
      });
      this.setState({ kategori: res.data.data.kategori || [] });
    } catch (err) {
      console.log(err);
    }
  };

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const { nama_alat, kategori_id, stok, editId } = this.state;
    try {
      if (editId) {
        await axios.put(`http://127.0.0.1:8000/api/alat/${editId}`, 
          { nama_alat, kategori_id, stok },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        alert("Update Alat Successful");
      } else {
        await axios.post("http://127.0.0.1:8000/api/alat", 
          { nama_alat, kategori_id, stok },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        alert("Create Alat Successful");
      }
      this.setState({ nama_alat: "", kategori_id: "", stok: "", editId: null, showForm: false });
      this.getData();
    } catch (err) {
      console.log("ERROR:", err.response?.data);
      alert("Terjadi kesalahan");
    }
  };

  handleDelete = async (id) => {
    const token = localStorage.getItem("token");
    try {
      await axios.delete(`http://127.0.0.1:8000/api/alat/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      this.getData(); 
    } catch (err) {
      console.log(err);
    }
  };

  handleEdit = (item) => {
    this.setState({
      nama_alat: item.nama_alat,
      kategori_id: item.kategori_id, 
      stok: item.stok,
      editId: item.id,
      showForm: true,
    });
  };

  render() {
    return (
      <div className="content">
        <div className="top-actions">
          <Link to="/home" className="home-btn">Home</Link>
          <button className="add-btn" onClick={() => this.setState({ showForm: true, editId: null, nama_alat: "", kategori_id: "", stok: "" })}>
            + Tambah Data
          </button>
        </div>

        {this.state.showForm && (
          <form onSubmit={this.handleSubmit} className="form">
            <div className="form-group">
              <label>Nama Alat</label>
              <input type="text" name="nama_alat" placeholder="Nama Alat" value={this.state.nama_alat} onChange={this.handleChange} className="input" required />
            </div>
            <div className="form-group">
              <label>Pilih Kategori</label>
              <select name="kategori_id" value={this.state.kategori_id} onChange={this.handleChange} className="input" required>
                <option value="">Pilih Kategori</option>
                {this.state.kategori.map((k) => (
                  <option key={k.id} value={k.id}>{k.nama_kategori}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Stok</label>
              <input type="number" name="stok" value={this.state.stok} onChange={this.handleChange} className="input" required />
            </div>
            <div className="button-group">
              <button className="submit-btn" type="submit">{this.state.editId ? "Update" : "Simpan"}</button>
              <button type="button" className="btn cancel" onClick={() => this.setState({ showForm: false })}>Batal</button>
            </div>
          </form>
        )}

        <table className="table-container">
          <thead>
            <tr>
              <th>No</th>
              <th>Nama Alat</th>
              <th>Kategori</th>
              <th>Stok</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {this.state.data.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.nama_alat}</td>
                <td>{item.kategori_name}</td>
                <td>{item.stok}</td>
                <td>
                  <button className="action-btn edit" onClick={() => this.handleEdit(item)}>Edit</button>
                  <button className="action-btn delete" onClick={() => this.handleDelete(item.id)}>Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
}
export default Alat;