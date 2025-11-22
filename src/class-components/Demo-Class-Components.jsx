
import axios from "axios";
import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as yup from "yup";
import { WeatherAPI  } from "../components/weather-api/weather-api";
import { Toolbar } from "../controlled-components/toolbar";

export class DemoClassComponent extends React.PureComponent
{
      constructor(){
         super();
      }

      render(){
          return(
            <div className="container-fluid">
               <Toolbar brandName="Shopper." menuItems={['Home', 'Shop', 'Pages', 'Blog']} />
               <h2>Weather</h2>
                <WeatherAPI />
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
}
