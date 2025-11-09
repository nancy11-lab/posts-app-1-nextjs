export default async function ShowArticlepage (props){
    console.log(props);
    const {title} = await props.params;

  return (
    <div>
      <h1>Show Article</h1>
      <h2>{title}</h2>

    </div>
  );
};

