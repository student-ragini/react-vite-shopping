import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react"


let searchContext = createContext(null);

export function MainComponent({ addToCart }){

    let search = useContext(searchContext);

    const [products, setProducts] = useState([{id:0, title:'', category:'', price:0, description:'', image:'', rating:{rate:0, count:0}}]);

    useEffect(()=>{

            axios.get(`https://fakestoreapi.com/products/category/${search}`)
         .then(response => {
             setProducts(response.data);
         });

    },[search])

    function handleAddClick(product){
        addToCart(product);
    }

    return(
        <div>
            <div className="h5">Search Results</div>
            <main className="d-flex flex-wrap overflow-auto p-4" style={{height:'400px'}}>
                {
                    products.map(product =>
                        <div key={product.id} className="card p-2 m-2" style={{width:'200px'}}>
                            <img className="card-img-top" src={product.image} height="120" />
                            <div className="card-header overflow-auto" style={{height:'110px'}}>
                                {product.title}
                            </div>
                            <div className="card-body">
                                $ {product.price}
                            </div>
                            <div className="card-footer">
                                <button onClick={()=> handleAddClick(product) } className="btn btn-warning w-100 bi bi-cart3"> Add to Cart </button>
                            </div>
                        </div>
                    )
                }
            </main>
        </div>
    )
}

export function ProductsSearch(){


    const [searchString, setSearchString] = useState('');

    const [contextValue, setContextValue] = useState('electronics');

    const [cartItems] = useState([]);

    const [cartCount, setCartCount] = useState(0);

    function handleSearchChange(e){
        setSearchString(e.target.value);
    }
    function handleSearchClick(){
        setContextValue(searchString);
    }
   
    function handleAddClickfromChild(product){
        alert(`${product.title}\n Added to Cart`);
        cartItems.push(product);
        setCartCount(cartItems.length);
    }

    return(
        <div className="container-fluid">
            <header className="mt-3 border border-2 p-4 d-flex justify-content-between align-items-center">
               <div>
                  <span className="fs-3 fw-bold">Shopping</span>
               </div>
               <div>
                 <div className="input-group" style={{width:'400px'}}>
                    <input type="text" onChange={handleSearchChange} placeholder="Search Fakestore categories" className="form-control" /> <button onClick={handleSearchClick} className="bi bi-search btn btn-warning"></button>
                  </div>
               </div>
               <div>
                  <button className="btn btn-warning bi bi-cart4 position-relative">
                      <span className="badge bg-danger rounded rounded-circle position-absolute">{cartCount}</span>
                  </button>
               </div>
            </header>
            <section className="mt-4 row">
                <div className="col-9">
                     <searchContext.Provider value={contextValue}>
                     <MainComponent addToCart={handleAddClickfromChild} />
                     </searchContext.Provider>
                </div>
                <div className="col-3">

                </div>
            </section>
        </div>
    )
}
