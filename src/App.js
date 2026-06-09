import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './Home';
import Kategori from './Kategori';
import Alat from './Alat';
import Peminjaman from './Peminjaman';
import Register from './Register';
import Login from './Login';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Register />} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/home' element={<Home />}>
          <Route path='kategori' element={<Kategori />} />
          <Route path='alat' element={<Alat />} />
          <Route path='peminjaman' element={<Peminjaman />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;