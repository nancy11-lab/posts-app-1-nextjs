import { Suspense } from "react";
import PostDetails from "../../components/PostDetails";

export default async function PostDetailsPage({ params }) {
  const { postId } = await params;

  const loadingJsx = (
    <div style={{display:'flex' , justifyContent:"center"}}>
      <div
        style={{
          marginTop: "1.5rem",
          width: "150px",
          height: "130px",
          background: "rgba(0 , 0 , 0 , 0.6)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          borderRadius: "0.7rem",
          color: "#fff",
        }}
      >
        <div className="lds-roller">
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>
    </div>
    // <div>
    //        <h1>Loading.....</h1>
    // </div>
  );

  return (
    <div style={{ padding: "0.5rem" }}>
      <h1>Post Details</h1>

      <Suspense fallback={loadingJsx}>
        <PostDetails postId={postId} />
      </Suspense>
    </div>
  );
}
