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

  // A distinct key from LotereyaDetails/CharityDetails' own `slug`-keyed
  // useApi call below (SSR's preload cache is shared across components by
  // key alone, and the two calls return different shapes — a raw post here
  // vs. a post wrapped with extras there — so they must not collide).
  const { data: post, error } = useApi(() => getPostBySlug(slug), `post-or-category:${slug}`);
  const { data: lotereyaId } = useApi(() => getCategoryIdBySlug("lotereya"), "category-id:lotereya");
  const { data: charityId } = useApi(() => getCategoryIdBySlug("charity"), "category-id:charity");

  if (error) return <p>Запись не найдена.</p>;
  if (!post || !lotereyaId || !charityId) return <Loader />;

  if (post.categories.includes(charityId)) return <CharityDetails />;
  return <LotereyaDetails />;
}

export default PostDetails;
