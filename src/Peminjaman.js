import { Component } from "react";
import axios from "axios";
import "./App.css";
import { Link } from "react-router-dom";

class Peminjaman extends Component {
  state = {
    data: [],
    alat: [],
    alat_id: "",
    tanggal_pinjam: "",
    tanggal_kembali: "",
    status: "",
    denda: "",
    editId: null,
    showForm: false,
  };

  componentDidMount() {
    this.getData();
    this.getAlat();
  }

  getData = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/peminjaman", {
        headers: { Authorization: `Bearer ${token}` },
      });
      // Menyesuaikan dengan response API: res.data.data.peminjaman
      this.setState({ data: res.data.data.peminjaman || [] });
    } catch (err) {
      console.log(err);
    }
  };

  getAlat = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/alat", {
        headers: { Authorization: `Bearer ${token}` },
      });
      this.setState({ alat: res.data.data.alat || [] });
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
    const { alat_id, tanggal_pinjam, tanggal_kembali, status, denda, editId } = this.state;
    try {
      const payload = { alat_id, tanggal_pinjam, tanggal_kembali, status, denda };
      if (editId) {
        await axios.put(`http://127.0.0.1:8000/api/peminjaman/${editId}`, payload, {
          headers: { Authorization: `Bearer ${token}` }
        });
        alert("Update Peminjaman Successful");
      } else {
        await axios.post("http://127.0.0.1:8000/api/peminjaman", payload, {
          headers: { Authorization: `Bearer ${token}` }
        });
        alert("Create Peminjaman Successful");
      }
      this.setState({ alat_id: "", tanggal_pinjam: "", tanggal_kembali: "", status: "", denda: "", editId: null, showForm: false });
      this.getData();
    } catch (err) {
      console.log("ERROR:", err.response?.data);
      alert("Terjadi kesalahan: Pastikan semua field terisi dengan benar");
    }
  };

  handleDelete = async (id) => {
    const token = localStorage.getItem("token");
    try {
      await axios.delete(`http://127.0.0.1:8000/api/peminjaman/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      this.getData();
    } catch (err) {
      console.log(err);
    }
  };

  handleEdit = (item) => {
    this.setState({
      alat_id: item.alat_id,
      tanggal_pinjam: item.tanggal_pinjam,
      tanggal_kembali: item.tanggal_kembali,
      status: item.status,
      denda: item.denda,
      editId: item.id,
      showForm: true,
    });
  };

  render() {
    return (
      <div className="content">
        <div className="top-actions">
          <Link to="/home" className="home-btn">Home</Link>
          <button className="add-btn" onClick={() => this.setState({ showForm: true, editId: null, alat_id: "", tanggal_pinjam: "", tanggal_kembali: "", status: "", denda: "" })}>
            + Tambah Data
          </button>
        </div>

        {this.state.showForm && (
          <form onSubmit={this.handleSubmit} className="form">
            <div className="form-group">
              <label>Pilih Alat</label>
              <select name="alat_id" value={this.state.alat_id} onChange={this.handleChange} className="input" required>
                <option value="">Pilih Alat</option>
                {this.state.alat.map((a) => (
                  <option key={a.id} value={a.id}>{a.nama_alat}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Tanggal Pinjam</label>
              <input type="date" name="tanggal_pinjam" value={this.state.tanggal_pinjam} onChange={this.handleChange} className="input" required />
            </div>
            <div className="form-group">
              <label>Tanggal Kembali</label>
              <input type="date" name="tanggal_kembali" value={this.state.tanggal_kembali} onChange={this.handleChange} className="input" required />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select name="status" value={this.state.status} onChange={this.handleChange} className="input" required>
                <option value="">Pilih Status</option>
                <option value="pending">Pending</option>
                <option value="disetujui">Disetujui</option>
                <option value="dikembalikan">Dikembalikan</option>
              </select>
            </div>
            <div className="form-group">
              <label>Denda</label>
              <input type="number" name="denda" placeholder="Denda" value={this.state.denda} onChange={this.handleChange} className="input" required />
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
              <th>User</th>
              <th>Alat</th>
              <th>Status</th>
              <th>Denda</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {this.state.data.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.user_name}</td>
                <td>{item.alat_name}</td>
                <td>{item.status}</td>
                <td>{item.denda}</td>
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

export default Peminjaman;