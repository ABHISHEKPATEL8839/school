import React, { useEffect, useState } from 'react'


import { useFormik } from 'formik';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
      let navigate = useNavigate();
    useEffect(()=>{
        if(localStorage.getItem("access_user")){
            navigate("/myprofile")
        }
    },[])


    let [errMsg, setErrMsg] = useState("");

    


    let LoginFrm = useFormik({
        validationSchema : LoginSchema,
        initialValues : {
            email : "",
            password : ""
        },
        onSubmit : (formData)=>{
            console.log(formData)
            axios
            .post(`${API_URL}/auth`, formData)
            .then(response=>{
                // console.log(response.data);return;
                if(response.data.success==true){
                    // {success:true, name : "", token : ""}
                    localStorage.setItem("name", response.data.name);
                    localStorage.setItem("access_user", response.data.token);
                    toast("You are successful Logged In ....", {
                        onClose : ()=>navigate("/")
                    })
                    // navigate("/");
                }
                else{
                    if(response.data.errType==1){
                        // {success:false, errType=1}
                        setErrMsg("This Email Id and Password is Incorrect")
                    }if(response.data.errType==2){
                        // {success:false, errType=2}
                        setErrMsg("This Password is Incorrect")

                    }
                }
            })
        }
    })
  return (
 <>
 
 
   <section class="contact_section layout_padding-bottom">
    <div class="container">

      <h2 class="main-heading">
       LOGIN

      </h2>
      <p class="text-center">
        WELCOME 

      </p>
      <div class="">
        <div class="contact_section-container">
            <form onSubmit={LoginFrm.handleSubmit}>
          <div class="row">
            <div class="col-md-6 mx-auto">
              <div class="contact-form">
                <form action="">
                 
               
                 
                        <div>
                            <label>Username/Email</label>
                            <input type='text' name="email" onChange={LoginFrm.handleChange} className={'form-control ' + (LoginFrm.errors.email && LoginFrm.touched.email ? 'is-invalid' : '')} placeholder='Username/Email' />
                        </div>
                  <div>
                            <label>Password</label>
                            <input type='password' name="password" onChange={LoginFrm.handleChange} className={'form-control ' + (LoginFrm.errors.password && LoginFrm.touched.password ? 'is-invalid' : '')} placeholder='Password' />
                        </div>   
                        <p className='text-danger m-0 text-center'>{errMsg}</p> 
                  <div class="d-flex justify-content-center">
                    <button type="submit" class="btn_on-hover">
                      Send
                    </button>
                    
                  </div>
                </form>
              </div>
            </div>
          </div>
          </form>
        </div>
      </div>

    </div>
  
  </section>
 </>
  )
}

export default Login