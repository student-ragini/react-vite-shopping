import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../node_modules/bootstrap/dist/css/bootstrap.css'
import '../node_modules/bootstrap-icons/font/bootstrap-icons.css'

import App from './App.jsx'
import { Home } from './components/home/home.jsx'
import { StateDemo } from './components/state/StateDemo.jsx'
import { DataBinding } from './components/data-binding/data-binding.jsx'
import { AjaxDemo } from './components/ajax-demo/ajax-demo.jsx'
import { DateDemo } from './components/date-demo/date-demo.jsx'
import { WeatherAPI } from './components/weather-api/weather-api.jsx'
import { DemoClassComponent } from './class-components/Demo-Class-Components.jsx'
import { TwoWayBinding } from './components/two-way-binding/two-way-binding.jsx'
import { EmiCalculator } from './components/emi-calculator/emi-calculator.jsx'
import { MouseDemo } from './components/mouse-demo/mouse-demo.jsx'
import { MouseAnimation } from './components/mouse-animation/mouse-animation.jsx'
import { KeyDemo } from './components/key-demo/key-demo.jsx'
import { PasswordDemo } from './components/password-demo/password-demo.jsx'
import { ButtonDemo } from './components/button-demo/button-demo.jsx'
import { ElementStateDemo } from './components/element-state-demo/element-state-demo.jsx'
import { TimerDemo } from './components/timer-demo/timer-demo.jsx'
import { CarouselDemo } from './components/carousel-demo/carousel-demo.jsx'
import { EventDemo } from './components/event-demo/event-demo.jsx'
import { FormDemo } from './components/form-demo/form-demo.jsx'
import { FormikDemo } from './components/formik-demo/formik-demo.jsx'
import { HookFormDemo } from './components/hook-form-demo/hook-form-demo.jsx'
import { CustomDemo } from './components/custom-demo/custom-demo.jsx'
import { ConditionalRender } from './components/conditional-render/conditional-render.jsx'
import { StateCondition } from './components/state-condition/state-condition.jsx'
import { Login } from './components/login/login.jsx'
import { CycleDemo } from './components/cycle-demo/cycle-demo.jsx'
import { ContextDemo } from './components/context-demo/context-demo.jsx'
import { DataTransport } from './components/data-transport.jsx/data-transport.jsx'
import { ProductsSearch } from './components/products-search/products-search.jsx'
import { ReducerDemo } from './components/reducer-demo/reducer-demo.jsx'
import { MemoDemo } from './components/memo-demo/memo-demo.jsx'
import { CookieDemo } from './components/cookie-demo/cookie-demo.jsx'
import { CookiesProvider } from 'react-cookie'
import { ShoppingIndex } from './shopping/shopping-index.jsx'
import { MUIDemo } from './components/mui-demo/mui-demo.jsx';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { FakestoreIndex } from './components/fakestore/fakestore-index.jsx'

createRoot(document.getElementById('root')).render(
 
      
        <FakestoreIndex />
    
)
 

  

