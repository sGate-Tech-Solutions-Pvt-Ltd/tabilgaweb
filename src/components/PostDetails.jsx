import { useParams } from "react-router";
import { getCategoryIdBySlug, getPostBySlug } from "../api/wp.js";
import { useApi } from "../api/woocommerce.js";
import LotereyaDetails from "./LotereyaDetails.jsx";
import CharityDetails from "./CharityDetails.jsx";
import Loader from "./Loader.jsx";

// The catch-all /:slug route serves posts from more than one WP category
// (lotereya, charity), each with its own hand-built layout/parser — so this
// resolves the post's category before picking which one to render.
function PostDetails() {
  const { slug } = useParams();

  const { data: post, error } = useApi(() => getPostBySlug(slug), slug);
  const { data: lotereyaId } = useApi(() => getCategoryIdBySlug("lotereya"), "category-id:lotereya");
  const { data: charityId } = useApi(() => getCategoryIdBySlug("charity"), "category-id:charity");

  if (error) return <p>Запись не найдена.</p>;
  if (!post || !lotereyaId || !charityId) return <Loader />;

  if (post.categories.includes(charityId)) return <CharityDetails />;
  return <LotereyaDetails />;
}

export default PostDetails;
