import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import About from './pages/About'
import Resources from './pages/Resources'
import Anatomy from './pages/Anatomy'
import CellMap from './pages/CellMap'
import Disease from './pages/Disease'
import DataModel from './pages/DataModel'
import UseCases from './pages/UseCases'
import Outreach from './pages/Outreach'

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="/datasets" element={<Resources />} />
                <Route path="/liver-map/anatomical" element={<Anatomy />} />
                <Route path="/liver-map/cell" element={<CellMap />} />
                <Route path="/diseases" element={<Disease />} />
                <Route path="/data-model" element={<DataModel />} />
                <Route path="/use-cases" element={<UseCases />} />
                <Route path="/outreach" element={<Outreach />} />
            </Routes>
        </Router>
    )
}

export default App
