import { useNavigate } from 'react-router-dom';
function Register() {
    const navigate = useNavigate();
    return (
        <>
            <h1>Hello Welcome</h1>
            <p>Click on Login</p>
            <button onClick={() => navigate('/Login')}>Login</button>
        </>
    );
}
export default Register;