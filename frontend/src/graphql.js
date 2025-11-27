import axios from 'axios';

const GRAPHQL_URL = import.meta.env.VITE_GRAPHQL_URL || 'http://localhost:4000/graphql';

export async function fetchGraphQL(query, variables = {}) {
  const res = await axios.post(GRAPHQL_URL, { query, variables });
  return res.data;
}
