import api from "../../api/axios";
 
export const cartApi = {
  getMyCart: () => api.get("/cart"),
  addItem: (payload) => api.post("/cart/items", payload),
  updateQty: (itemId, qty) => api.patch(`/cart/items/${itemId}`, { qty }),
  removeItem: (itemId) => api.delete(`/cart/items/${itemId}`),
  clear: () => api.delete("/cart/clear"),
};
