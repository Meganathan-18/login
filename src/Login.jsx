import React, { useState } from "react";
import "./css/Login.css";

function Login(){

    const [pwd1, setPwd1] = useState("");
    const [pwd2, setPwd2] = useState("");

    const [isMatch, setIsMatch] = useState(true);

    function handlePwd1Change(event){
        console.log(event.target.value);
        setPwd1(event.target.value);
    }

    function handlePwd2Change(event){
        console.log(event.target.value);
        setPwd2(event.target.value);

        if(pwd1 === event.target.value){
            console.log("Passwords match");
            setIsMatch(true);
        } else {
            console.log("Passwords do not match");
            setIsMatch(false);
        }
    }

    return(
        <div className="form-class">
            <form>
                <div className="mb-3">
                    <label className="form-label">Email address</label>
                    <input type="email" className="form-control" />
                    <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                </div>
                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input value={pwd1} onChange={handlePwd1Change} type="password" className="form-control" />
                </div>
                <div className="mb-3">
                    <label className="form-label">Re-enter Password</label>
                    <input value={pwd2} onChange={handlePwd2Change} type="password" className="form-control" />
                </div>
                <div className="mb-3 form-check">
                    <input type="checkbox" className="form-check-input" id="exampleCheck1" />
                    <label className="form-check-label" >Agree</label>
                </div>
                <p>{isMatch ? "" : "Passwords do not match."}</p>
                <button type="submit" className="btn btn-primary">Submit</button>
            </form>
        </div>
    );
};

export default Login;
