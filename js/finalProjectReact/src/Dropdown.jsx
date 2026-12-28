import { useNavigate, useParams } from "react-router"

export default function Dropdown({ blogs}) {
  const navigate = useNavigate();
  const { blogId } = useParams();

  function handleSelectedBlog(e) {
    navigate(`/blog/${e.target.value}`);
  }
  
  return (
    <>
      <select id="blogDropdown" value={blogId || ""} onChange={handleSelectedBlog}>
        <option value="" hidden>Select a blog/user</option>
        {blogs?.map((b) => <option key={b.id} value={b.id}>{`Name: ${b.name} Website: ${b.website} Company:  ${b.company.name}`}</option>)}
      </select>
    </>
  )
}
