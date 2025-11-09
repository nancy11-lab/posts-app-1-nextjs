import Link from "next/link.js";
import Todo from "../components/Todo.jsx";
import styles from "./page.module.css";

export default async function PostsPage() {
  //   const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  //   const todo = await response.json();
  //   get all posts
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    next: {
      revalidate: 120,
    },
  });
  const posts = await response.json();
  //   console.log(posts);
  const postsJsx = posts.map((post) => {
    return (
      <Link href={`/posts/${post.id}`} className={styles.post} key={post.id}>
        <div
          style={{
            width: "100%",
            background: "#fff",
            borderRadius: "1rem",
            padding: "0.5rem 1rem",
            border: "1px solid #ddd",
            marginBottom: "1rem",
          }}
        >
          <h2
            style={{
              textTransform: "capitalize",
              fontSize: "23px",
              marginBottom: "0.7rem",
              color: "rgb(58,88,208)",
            }}
          >
            {post.title}
          </h2>
          <p style={{ lineHeight: "1.7", color: "#777" }}>{post.body}</p>
        </div>
      </Link>
    );
  });
  return (
    <div>
      <h1 style={{ marginBottom: "1rem" }}>Posts Page</h1>
      {/* <div>
        <h2 style={{ color: "blue" }}>Todo from Server Side : {todo.title}</h2>
      </div> */}

      {/* <Todo /> */}
      {/* Posts */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {postsJsx}
      </div>
      {/* End-Posts */}
    </div>
  );
}
