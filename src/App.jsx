import React,{ useState } from "react"
function App() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setpassword] = useState("")
  const [submittedData,setsubmittedData] = useState(null);
  const handleSumbit =(e)=>{
    e.preventDefault();
    const data = {name,email,password};
    setsubmittedData(data);
    setName(" ");
    setEmail(" ");
    setpassword(" ");
    };

  return (
    <div>
      <h1>Form</h1>
      <form onSubmit={handleSumbit}>
      <label>Name</label>
      <input type="text"
      placeholder="Enter your name"
      value={name}
      onChange={(e)=>setName(e.target.value)}
      required/>
      <br></br>

<label>Email</label>
      <input type="Email"
      placeholder="Enter your email"
      value={email}
      onChange={(e)=>setEmail(e.target.value)}
      required/>
      <br></br>

<label>Password</label>
      <input type="password"
      placeholder="Enter your password"
      value={password}
      onChange={(e)=>setpassword(e.target.value)}
      required/>
      <br></br>

      <button type="Submit" className="btn">Submit</button>
      </form>

      {submittedData && (
        <div className="output-card">
        <h2>Submitted Data</h2>
        <p><strong>Name=</strong>{submittedData.name}</p>
        <p><strong>Email=</strong>{submittedData.email}</p>
        <p><strong>password=</strong>{submittedData.password}</p>
        </div>
  )}
  </div>
        ); 
      }
export default App
