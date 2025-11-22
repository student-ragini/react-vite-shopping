import axios from "axios";
import { useEffect, useState } from "react";
import './mouse-demo.css';

export function MouseDemo(){

    const [mobiles, setMobiles] = useState([{img_src:''}]);
    const [previewSrc, setPreviewSrc] = useState('m1.JPG');

    useEffect(()=>{

        axios.get('mobiles.json')
        .then(response=>{
            setMobiles(response.data);
        })

    },[])

    function handleMouseOver(e){
        setPreviewSrc(e.target.src);
    }

    return(
        <div className="container-fluid">
            <div className="row mt-4">
                <div className="col-1">
                    {
                        mobiles.map((mobile,i)=>
                        <div key={i} className="my-4">
                          <img onMouseOver={handleMouseOver} width="50" height="50" src={mobile.img_src} />
                        </div>)
                    }
                </div>
                <div className="col-11">
                    <img src={previewSrc} width="300" height="400"/>
                </div>
            </div>
        </div>
    )
}