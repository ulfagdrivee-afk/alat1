import { Component } from "react";
import axios from "axios";
import "./App.css";
import { Link } from "react-router-dom";

class Kategori extends Component {
  state = {
    data: [],
    nama_kategori: "",
    editId: null,
    showForm: false,
    errors: {},
  };

  componentDidMount() {
    this.getData();
  }

  getData = async () => {
    const token = localStorage.getItem("token");
    const res = await axios.get(
      "http://127.0.0.1:8000/api/kategori",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    this.setState({
      data: res.data.data,
    });
  };

  handleChange = (e) => {
    this.setState({
      [e.target.name]: e.target.value,
    });
  };

  handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const {
      nama_kategori,
      editId,
    } = this.state;
    try {
      if (editId) {
        await axios.put(
          `http://127.0.0.1:8000/api/kategori/${editId}`,
          {nama_kategori},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        alert("Update Kategori Successful");
      } else {
        await axios.post(
          "http://127.0.0.1:8000/api/kategori",
          {nama_kategori },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        alert("Create Kategori Successful");
      }
      this.setState({
        nama_kategori: "",
        editId: null,
        showForm: false,
        errors: {},
      });

      this.getData();
    } catch (err) {
      this.setState({
        errors: err.response?.data?.errors || {},
      });
    }
  };

  handleEdit = (item) => {
    this.setState({
      nama_kategori: item.nama_kategori,
      editId: item.id,
      showForm: true,
      errors: {},
    });
  };

handleDelete = async (id) => {
  const token = localStorage.getItem("token");
  try {
    await axios.delete(
      `http://127.0.0.1:8000/api/kategori/${id}`,
       {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    this.setState({
      data: this.state.data.filter((item) => item.id !== id),
    });

  } catch (err) {
    console.log(err);
  }
};
  render() {
 
    return (
      <div className="content">
        <div className="top-actions">
          <Link to="/home" className="home-btn">
            Home
          </Link>
            <button
              className="add-btn"
              onClick={() =>
                this.setState({
                  showForm: true,
                })
              }
            >
              + Tambah Data
            </button>
        </div>

        {this.state.showForm && (
          <form onSubmit={this.handleSubmit}>
                  <div className="form-group">
      <label>Nama Kategori</label>
            <input
            type="text"
              name="nama_kategori"
              placeholder="Nama Kategori"
              value={this.state.nama_kategori}
              onChange={this.handleChange}
              className="input"
            />
            </div>
      
            {this.state.errors.nama_kategori && (
              <p className="error">
                {this.state.errors.nama_kategori[0]}
              </p>
            )}
            <div className="button-group">
              <button className="submit-btn">
                {this.state.editId
                  ? "Update"
                  : "Simpan"}
              </button>

              <button
                type="button"
                className="btn"
                onClick={() =>
                  this.setState({
                    showForm: false,
                        nama_kategori: "",
                    editId: null,
                  })
                }
              >
                Batal
              </button>
            </div>

          </form>
        )}

        <div className="table-container">
          <table>

            <thead>
              <tr>
                <th>No</th>
                <th>Nama Kategori</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {this.state.data.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>{item.nama_kategori}</td>

                  <td>
                      <>
                        <button
                          className="action-btn edit"
                          onClick={() =>
                            this.handleEdit(item)
                          }
                        >
                          Edit
                        </button>

                        <button
                          className="action-btn delete"
                          onClick={() =>
                            this.handleDelete(item.id)
                          }
                        >
                          Hapus
                        </button>
                      </>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>

      </div>
    );
  }
}

export default Kategori;