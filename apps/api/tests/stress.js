import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  vus: 1,
  duration: "30s",
};

export default function () {
  const url = "http://localhost:4000/graphql";

  const query = `
    query {
      releases {
        id
        name
        status
        steps
      }
    }
  `;

  const payload = JSON.stringify({ query });

  const params = {
    headers: {
      "Content-Type": "application/json",
    },
  };

  const response = http.post(url, payload, params);

  check(response, {
    "status is 200": (r) => r.status === 200,
    "GraphQL response has data": (r) => {
      const body = r.json();
      return body.data?.releases !== undefined;
    },
  });

  sleep(1);
}
