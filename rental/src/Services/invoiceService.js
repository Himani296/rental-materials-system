import axios from "axios";

const API="http://localhost:5000/api/invoices";
export const getInvoices = () => {
  return axios.get(`${API}`);
};

export const getEligibleChallans=(customerId)=>{
 return axios.get(`${API}/eligible-challans?customer=${customerId}`);
}

export const createInvoice=(data)=>{
 return axios.post(`${API}/create`,data);
}
// Update an invoice by ID
export const updateInvoice = (id, data) => {
  return axios.put(`${API}/${id}`, data);
};

// Delete an invoice by ID
export const deleteInvoice = (id) => {
  return axios.delete(`${API}/${id}`);
};