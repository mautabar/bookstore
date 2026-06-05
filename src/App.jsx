import {useState, useEffect} from 'react'
import './App.css'
import { AgGridReact } from 'ag-grid-react'
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community'
import Toolbar from '@mui/material/Toolbar'
import AppBar from '@mui/material/AppBar'
import Typography from '@mui/material/Typography'
import AddBook from './AddBook.jsx'
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';

ModuleRegistry.registerModules([AllCommunityModule]);

function App() {
  const [books, setBooks] = useState([])

  const [colDefs, setColDefs] = useState([
    {field: 'title'},
    {field: 'author'},
    {field: 'year'},
    {field: 'isbn'},
    {field: 'price'},
    { 
      headerName: '',
      field: 'id',
      width: 90,
      cellRenderer: params => 
      <IconButton onClick={() => deleteBook(params.value)} size="small" color="error">
        <DeleteIcon />
      </IconButton> 
    }
  ])

  //Add keys to the book objects
  const addKeys = (data) => {
    const keys = Object.keys(data)
    const valueKeys = Object.values(data).
    map((item,index) => 
      Object.defineProperty(item, 'id', {value:keys[index]})
    );

    setBooks(valueKeys)
  }

  const fetchItems = () => {
    fetch('https://bookstore-10447-default-rtdb.firebaseio.com/books/.json')
    .then(response => response.json())
    //.then(data => setBooks(Object.values(data)))
    .then(data => addKeys(data))
    .catch(err => console.log(err))
  }

  const addBook = (newBook) => {
    fetch('https://bookstore-10447-default-rtdb.firebaseio.com/books/.json',
      {
        method: 'POST',
        body: JSON.stringify(newBook)
      }
    )
    .then(response => fetchItems())
    .catch(err => console.log(err))
  }

  const deleteBook = (id) => {
    fetch(`https://bookstore-10447-default-rtdb.firebaseio.com/books/${id}.json`,
    {
      method: 'DELETE',
    })
    .then(response => fetchItems())
    .catch(err => console.error(err))
  } 

  useEffect(()=>{
    fetchItems();
  },[])
  
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h5">
            Bookstore
          </Typography>
        </Toolbar>
      </AppBar>
      <AddBook addBook={addBook} />
      <div style={{height:500, width:1100}}>
        <AgGridReact
        rowData={books}
        columnDefs={colDefs}
        ></AgGridReact>
      </div>
    </>
  )
}

export default App
