import { useState } from "react";
import { DataGrid } from "../../controlled-components/data-grid";


export function CustomDemo(){


    const [layout, setLayout] = useState('card');

    function handleLayoutChange(e){
        setLayout(e.target.value);
    }

    return(
        <div className="container-fluid">
            <h2>Employee</h2>
            <div className="my-3 w-25">
                <label className="form-label">Select Layout</label>
                <div>
                  <select onChange={handleLayoutChange} className="form-select">
                    <option>Select Layout</option>
                    <option value='grid'>Grid</option>
                    <option value='card'>Card</option>
                  </select>
                </div>
            </div>
            <DataGrid layout={layout} theme="table-warning" sorting={true} caption="Employees Data Table" fields={['First Name', 'Last Name', 'Designation', 'Salary']} data={[{FirstName:'Raj', LastName:'Kumar', Designation:'Developer', Salary:56000}, {FirstName:'Kiran', LastName:'Kumar', Designation:'Admin', Salary:46000}]} />
            <h2>IPL Points Table</h2>
            <DataGrid layout='grid' theme="table-danger" caption="Playoff's Table" fields={['TEAM', 'WON', 'LOST', 'NRR', 'PTS']} data={[{Team:'MI', Won:2, Lost:1, NRR:0.56, PTS:4}]} />
        </div>
    )
}