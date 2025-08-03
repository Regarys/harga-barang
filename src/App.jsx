import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios';

function App() {
  const [ data, setData ] = useState([]);
  const [ searchQuery, setSearchQuery ] = useState("");


  useEffect(() =>{
    axios
      .get("https://api.sheetbest.com/sheets/7ed2f9a0-36ef-4d4d-b351-63dc0f2e8eed")
      .then((response)=>{
          setData(response.data);
        })
      .catch((error)=> console.error("Gagal ambil data : ",error));
  }, []);

  const filteredData = data.filter((barang) =>{
    const query = searchQuery.toLowerCase();
    return (
      barang["Nama Barang"].toLowerCase().includes(query)
    )
  });

  return (
    <>
      <div className="container">
        <h1>Daftar Barang</h1>
        <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="search-bar"/>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Nama Barang</th>
                <th>Harga</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.length > 0 ? (
                filteredData.map((barang) => (
                  <tr key={barang.ID}>
                    <td>{barang["Nama Barang"]}</td>
                    <td>{barang["Harga Barang"]}</td>
                  </tr>
                ))
              ) : (
                  <tr>
                    <td colSpan="4">Data tidak ditemukan</td>
                  </tr>
                )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export default App
