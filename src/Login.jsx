import { useState } from 'react';
import  { useNavigate } from 'react-router-dom';
function Login() {
    const [username,setUsername]=useState('');
    const[password,setPassword]=useState('');
    const navigate =useNavigate();
     const handleLogin=async()=>{
        try{
            const res=await axios.fetch('hhtps://localhost:5000/api/login',{
            username,
            password,

        });
        localStorage.setItem('token',res.data.token);
        navigate('/dashboard');
    }catch(err){
        alert(err.response?.data?.error||'Login failed');
    }

     };
     return(
        <div style={sytle.container}>
            <h2> 🔒Login</h2>
            <input placeholder="Username" onChange={e => setUsername(e.target.value)} sytle={StyleSheet.input}/>
            <input type="password" placeholder='password' onChange={e=>setPassword(e.target.value)} sytle={StyleSheet.input}/>
            <button onClick ={handleLogin} style={sytle.button}>Login</button>
            <p>Don't have an account? <span onClick={() => navigate('/register')} style={Styles.link}>Register</span></p>
        </div>
     );
}
 