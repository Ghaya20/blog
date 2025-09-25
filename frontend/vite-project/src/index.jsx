import ReactDOM from "react-dom/client";
import PostList from "./pages/PostList";

const AppLayout = () =>{
  return(
    <>
      <PostList/>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout/>)