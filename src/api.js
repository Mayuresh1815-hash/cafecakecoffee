// const BASE_URL = "http://localhost:3001";

// export const getProducts = async () => {
//   const response = await fetch(`${BASE_URL}/products`);
//   return response.json();
// };

// export const getOrders = async () => {
//   const response = await fetch(`${BASE_URL}/orders`);
//   return response.json();
// };

// export const placeOrder = async (order) => {
//   const response = await fetch(`${BASE_URL}/orders`, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify(order),
//   });

//   return response.json();
// };
const BASE_URL = "http://localhost:3001";

export const getProducts = async () => {
  const response = await fetch(`${BASE_URL}/products`);
  return response.json();
};

export const getOrders = async () => {
  const response = await fetch(`${BASE_URL}/orders`);
  return response.json();
};

export const placeOrder = async (order) => {
  const response = await fetch(`${BASE_URL}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(order),
  });

  return response.json();
};

export const addProduct = async (product) => {
  const response = await fetch(`${BASE_URL}/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  });

  return response.json();
};

export const deleteProduct = async (id) => {
  await fetch(`${BASE_URL}/products/${id}`, {
    method: "DELETE",
  });
};