import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { WeatherAPI } from "../components/weather-api/weather-api";
import { EmiCalculator } from "../components/emi-calculator/emi-calculator";

export function ShoppingIndex(){
    return(
        <div className="container-fluid">
            <BrowserRouter>
                <header className="p-2 text-center border border-1">
                        <h2>Shopping</h2>
                        <nav>
                            <span className="mx-4"><Link to="/"> Home </Link></span>
                            <span className="mx-4"><Link to="mobiles"> Mobiles </Link></span>
                            <span className="mx-4"><Link to="women"> Women </Link></span>
                            <span className="mx-4"><Link to="weather"> Weather </Link></span>
                            <span className="mx-4"><Link to="emi"> EMI Calculator </Link></span>
                        </nav>
                </header>
                <section className="mt-4 p-4">
                    <Routes>
                        <Route path="/" element={<div><h5>Shopping Home</h5><p>Women Fashion | Kids Fashion | Mobiles</p></div>} />
                        <Route path="mobiles" element={<div><h5>Mobiles</h5><p>Apple | Samsung | RealMe</p></div>} />
                        <Route path="women" element={<div><h5>Women Fashion</h5> <p>Clothing | Jewelery | Accessories</p> </div>} />
                        <Route path="weather" element={<WeatherAPI />} />
                        <Route path="emi" element={<EmiCalculator/>} />
                        <Route path="*" element={<div><h5>Not Found</h5><p>Sorry the path requested can't be served.</p></div>} />
                    </Routes>
                </section>
           
            </BrowserRouter>
        </div>
    )
}
