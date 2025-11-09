export default async function PostDetails({ postId }) {
  await new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 2000);
  });

  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${postId}`,
    {
      next: {
        revalidate: 120,
      },
    }
  );
  const post = await response.json();

  return (
    <div
      style={{
        marginTop: "1rem",
        border: "1px solid #eee",
        borderRadius: "0.5rem",
        padding: "0.5rem 1rem",
        textTransform: "capitalize",
      }}
    >
      {/* Title-post */}
      <div
        style={{
          marginBottom: "0.7rem",
          display: "flex",
          gap: "0.3rem",
          alignItems: "center",
          flexWrap: "wrap",
          padding: 0,
        }}
      >
        <h3>Post Title : </h3>
        <h2 style={{ color: "rgb(58,88,208)" }}>{post.title}</h2>
      </div>
      {/* Body-post*/}
      <div
        style={{
          margin: "0.7rem 0",
          display: "flex",
          gap: "0.3rem",
          alignItems: "center",
          flexWrap: "wrap",
          padding: 0,
        }}
      >
        <h3>Post Body : </h3>
        <p style={{ lineHeight: "1.7", color: "#777" }}>{post.body}</p>
      </div>
    </div>
  );
}
