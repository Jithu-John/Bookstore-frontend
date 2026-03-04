import commonAPI from "./commonAPI";
import { ServerURL } from "./serverURL";

// All Apis

// Register API
export const registerAPI = async (reqBody) => {
    return await commonAPI("POST", `${ServerURL}/register`, reqBody)
}

// Login
export const loginAPI = async (reqBody) => {
    return await commonAPI("POST", `${ServerURL}/login`, reqBody)
}

// GoogleLogin
export const GoogleLoginAPI = async (reqBody) => {
    return await commonAPI("POST", `${ServerURL}/google-login`, reqBody)
}

// Add Book
export const addBookAPI = async (reqBody, reqHeader) => {
    return await commonAPI("POST", `${ServerURL}/add-book`, reqBody, reqHeader)
}

// Get Book
export const getHomeBookAPI = async () => {
    return await commonAPI("GET", `${ServerURL}/home-books`)
}


// Get All Book
export const getAllBookAPI = async (searchKey, reqHeader) => {
    return await commonAPI("GET", `${ServerURL}/all-books?search=${searchKey}`, {}, reqHeader)
}


// Get All user Book
export const bookStatusAPI = async (reqHeader) => {
    return await commonAPI("GET", `${ServerURL}/user-books`, {}, reqHeader)
}

// Delete user added book
export const removeBookStatusAPI = async (id, reqHeader) => {
    return await commonAPI("DELETE", `${ServerURL}/remove-book/${id}`, {}, reqHeader)
}

// get user bought book
export const getUserBoughtBooksAPI = async (reqHeader)=> {
    return await commonAPI("GET", `${ServerURL}/user-boughtbook`, {}, reqHeader)
}

// view Book
export const viewBookAPI = async (id, reqHeader) => {
    return await commonAPI("GET", `${ServerURL}/view-book/${id}`, {}, reqHeader)
}


// User profiile update
export const updateUserProfilAPI = async (reqBody, reqHeader) => {
    return await commonAPI("PUT", `${ServerURL}/update-profile`, reqBody, reqHeader)
}


// Make Payment
export const makePaymentAPI = async (reqBody, reqHeader) => {
    return await commonAPI("POST", `${ServerURL}/make-payment`,reqBody, reqHeader )
} 


// // // ADMIN // // //
// Get All Book
export const getAllAdminBooksAPI = async (reqHeader) => {
    return await commonAPI("GET", `${ServerURL}/admin-allbooks`, {}, reqHeader)
}

// Approve Book
export const approveBookAPI = async (id, reqHeader) => {
    return await commonAPI("PUT", `${ServerURL}/admin-updatebook/${id}`, {}, reqHeader)
}


// Admin profiile update
export const updateAdminProfilAPI = async (reqBody, reqHeader) => {
    return await commonAPI("PUT", `${ServerURL}/admin-updateprofile`, reqBody, reqHeader)
}

// Get All users
export const getAllUsersAPI = async (reqHeader) => {
    return await commonAPI("GET", `${ServerURL}/admin-allusers`, {}, reqHeader)
}