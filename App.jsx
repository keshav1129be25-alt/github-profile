import "./App.css";
import {useState} from 'react';

const App=()=>{
  const[selected,subSelected]=useState("");
  const[user,setUser]=useState(null);
  const[error,setError]=useState("");
  const[loading,setLoading]=useState(false);
  const [repo,setRepo]=useState([]);


   async function searchUser(e){
    e.preventDefault();
    setUser(null);
    try{
      setLoading(true);
    let url=`https://api.github.com/users/${encodeURIComponent(selected)}`;
    const res=await fetch(url)
    if(!res.ok) throw new Error("user not found");
    const data=await res.json();
    setUser(data);

    let url2= `https://api.github.com/user/${encodeURIComponent(selected)}/repos`;
    const res2=await fetch(url2);
    const data2=await res2.json();
    setRepo(data2);
    }
    catch(err){
      setError(err.message);
    }
    finally{
      setLoading(false);
    }
  }
  return <>
  <div>
    <h1>github profile viewer</h1>
    <form onSubmit={searchUser}>
      <input type="search"  value={selected} onChange={(e)=> subSelected(e.target.value)}/>
      <button>search</button>
    </form>

    <div>
      {user && (
        <div>
          <img src={user.avatar_url} alt="github avatar" />
          <h2>{user.login}</h2>
          <p>{user.name}</p>
      <p>{user.bio}</p>
      <p>Followers: {user.followers}</p>
      <p>Following: {user.following}</p>
        </div>
      )}
    </div>

    <div>
      {
        repo.length>0 && (
          <div>
            <h1>repository detail</h1>
            {
              repo.map((val)=> (
                <span><a href="">{repo.name}</a></span>
              ))
            }
          </div>
        )
      }
    </div>
  </div>
  </>
}

export default App;