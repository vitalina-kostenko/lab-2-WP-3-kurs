import React from 'react';
import './App.css';
import Exercise1 from "./components/pages/exercise 1/map";
import ResponsiveAppBar from "./components/header/header";
import Exercise2 from "./components/pages/exercise 2/list";
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import {Box} from '@mui/material';
import {Exercise3} from "./components/pages/exercise 3/square";


function App() {
    return (
        <BrowserRouter>
            <div className="App">
                <ResponsiveAppBar/>
                <Box sx={{ padding: '2rem' }}>
                    <Routes>
                        <Route path='/exercise1' element={<Exercise1/>}/>
                        <Route path='/exercise2' element={<Exercise2/>}/>
                        <Route path='/exercise3' element={<Exercise3/>}/>
                    </Routes>
                </Box>
            </div>
        </BrowserRouter>
    );
}

export default App;
