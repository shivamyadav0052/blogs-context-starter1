import { createContext, useState } from "react";
import { baseUrl } from "../baseUrl";

// Step 1: Create Context
export const AppContext = createContext();

export default function AppContextProvider({ children }) {
  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(null);

  // Fetch blog posts
  async function fetchBlogPosts(page = 1) {
    setLoading(true);
    let url = `${baseUrl}?page=${page}`;
    console.log("printing the final URL");
    console.log(url);



    try {
      let url = `${baseUrl}?page=${page}`;
      const result = await fetch(url);
      const data = await result.json();
      setPage(data.page);
      setPosts(data.posts);
      setTotalPages(data.totalPages);

    } 
    catch (error) {
      console.error("Error fetching data:", error);
      setPosts([]);
      setTotalPages(null);
    }
    setLoading(false);
  }

  // Handle pagination
  function handlePageChange(newPage) {
    setPage(newPage);
    fetchBlogPosts(newPage);
  }

  // Step 2: Provide Context Value
 
    const value={
        posts,
        setPosts,
        loading,
        setLoading,
        page,
        setPage,
        totalPages,
        setTotalPages,
        fetchBlogPosts,
        handlePageChange,
      };
    
     //step2
     return<AppContext.Provider value={value}>
      {children}
     </AppContext.Provider>;
}
