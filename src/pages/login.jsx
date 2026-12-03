import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [eusername, seteusername] = useState("");
    const [epassword, seteepassword] = useState("");
    const [error, setError] = useState("");

    function checkUser() {

        const savedUsers = JSON.parse(localStorage.getItem("users")) || [];

        const foundUser = savedUsers.find(function(item) {
            return (
                item.username === eusername.trim() &&
                item.password === epassword
            );
        });

        if (foundUser) {
            setError("");
            navigate("/landing", {
                state: { user: foundUser }
            });
        } 
        else {
            setError("Please sign up before login");
        }
    }

    return (
        <div className="bg-black p-10">
            <div className="bg-[#EFEFEF] p-10 border rounded-md">

                <h1 className="font-bold text-2xl">Hello Hi!</h1>
                <p>Login here :)</p>

                {error && (
                    <p className="text-red-600">{error}</p>
                )}

                <input
                    type="text"
                    placeholder="Username"
                    value={eusername}
                    className="border border-black rounded-md p-1 m-1"
                    onChange={(evt) => seteusername(evt.target.value)}
                />

                <br />

                <input
                    type="password"
                    placeholder="Password"
                    value={epassword}
                     className="border border-black rounded-md p-1 m-1"
                    onChange={(evt) => seteepassword(evt.target.value)}
                />

                <br />

                <button
                    onClick={checkUser}
                    className="bg-violet-600 text-white p-2 m-2 rounded"
                >
                    Login
                </button>

                <p>
                    Don't have an account?
                    <Link to="/Signup"> Signup</Link>
                </p>

            </div>
        </div>
    );
}

export default Login;