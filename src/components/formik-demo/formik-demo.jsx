import { Formik, Form, Field, ErrorMessage } from "formik";
import * as yup from "yup";

export function FormikDemo(){
    return(
        <div className="container-fluid">
            <h2>Register User</h2>
            <Formik initialValues={{UserName:'', Age:0}} validationSchema={yup.object({UserName:yup.string().required('Name Required').min(4, 'Name too short'), Age: yup.number().required('Age Required')})} onSubmit={(values)=>{console.log(values)}} >
                {
                    form =>
                        <Form>
                        <dl>
                            <dt>User Name</dt>
                            <dd><Field type="text" name="UserName" /></dd>
                            <dd className="text-danger"><ErrorMessage name="UserName"/></dd>
                            <dt>Age</dt>
                            <dd><Field type="number" name="Age" /></dd>
                            <dd className="text-danger"><ErrorMessage name="Age" /></dd>
                        </dl>
                        <button disabled={(form.isValid)?false:true} type="submit">Submit</button>
                      </Form>
                }
            </Formik>
        </div>
    )
}