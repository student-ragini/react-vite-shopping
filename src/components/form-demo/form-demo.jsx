import { useFormik } from "formik"

export function FormDemo(){


    function ValidateUser(formData){
        var errors = {UserName:'', Email:'', Age:'', Gender:'', City:'', Mobile:''};

        if(formData.UserName.length===0){
            errors.UserName = 'User Name Required';
        } else {
            if(formData.UserName.length<4){
                errors.UserName = 'Name too short';
            }
        }

        if(formData.Age.length===0){
            errors.Age = 'Age Required';
        } else {
            if(isNaN(formData.Age)){
                errors.Age = 'Age must be a number';
            } else {
                errors.Age = '';
            }
        }

        if(formData.Gender===''){
            errors.Gender = 'Please Select Gender';
        } else {
            errors.Gender = '';
        }

        if(formData.City==='-1'){
            errors.City = 'Please select your city';
        } else {
            errors.City = '';
        }

        if(formData.Mobile.match(/\+91\d{10}/)){
            errors.Mobile = '';
        } else {
            errors.Mobile = 'Invalid Mobile +91 10 digits'
        }


        return errors;
    }

    const formik = useFormik({
        initialValues: {
            UserName : '',
            Email: '',
            Age: 0,
            Gender: '',
            City: '',
            Mobile: ''
        },
        validate : ValidateUser,
        onSubmit : (data) => {
            console.log(data);
        }
    })
   

    return(
        <div className="container-fluid">
            <h3>Register User</h3>
            <form onSubmit={formik.handleSubmit} noValidate>
                <dl>
                    <dt>User Name</dt>
                    <dd><input type="text" minLength={4} onChange={formik.handleChange} name="UserName" /></dd>
                    <dd className="text-danger">{formik.errors.UserName}</dd>
                    <dt>Email</dt>
                    <dd><input type="email" onChange={formik.handleChange} name="Email" /></dd>
                    <dt>Age</dt>
                    <dd><input type="age" onChange={formik.handleChange} name="Age" /></dd>
                    <dd className="text-danger">{formik.errors.Age}</dd>
                    <dt>Gender</dt>
                    <dd>
                        <input type="radio" onChange={formik.handleChange} name="Gender" value="Male"/ > <label> Male</label>  
                        <input type="radio" onChange={formik.handleChange} name="Gender" value="Female"/ > <label> Female </label>
                    </dd>
                    <dd className="text-danger">{formik.errors.Gender}</dd>
                    <dt>City</dt>
                    <dd>
                        <select name="City" onChange={formik.handleChange}>
                            <option value="-1">Select City</option>
                            <option value="Delhi">Delhi</option>
                            <option value="Hyderabad">Hyderabad</option>
                        </select>
                    </dd>
                    <dd className="text-danger">{formik.errors.City}</dd>
                    <dt>Mobile</dt>
                    <dd><input type="text" name="Mobile" onChange={formik.handleChange} /></dd>
                    <dd className="text-danger">{formik.errors.Mobile}</dd>
                </dl>
                <button type="submit">Submit</button>
                <h5>Please check the following errors:</h5>
                <ul className="list-unstyled text-danger">
                    {
                        Object.keys(formik.errors).map(key=> <li key={key}>{formik.errors[key]}</li>)
                    }
                </ul>
            </form>
        </div>
    )
}