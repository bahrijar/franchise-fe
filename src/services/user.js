/* eslint-disable camelcase */
import axios from 'axios';
import Swal from 'sweetalert2';
import { URL_API } from '../core/constant';

const getUserAll = async (table, cb) => {
    try {
        const users = await axios({
            method: 'GET',
            url: `${URL_API}/users?populate=Upload&page=${table.page}&pageSize=${table.limit}${table.sort}${table.search}`
        });
        cb(users.data);
    } catch (err) {
        // ${table.pagination}${table.sort}${table.search}
        console.log(err);
    }
};

const getUserById = async (cb, id, params = '') => {
    try {
        const users = await axios({
            method: 'GET',
            url: `${URL_API}/users/${id}${params}`
        });
        cb(users.data);
    } catch (err) {
        console.log(err);
    }
};

const updateUserById = async (values, id) => {
    try {
        const formData = new FormData();

        const { name, phoneNumber, bank_name, bank_account, legal_number, image } = values;

        const tempObj = {
            name,
            phoneNumber,
            bank_name,
            bank_account,
            legal_number
        };

        if (typeof image === 'object') {
            formData.append('image', image);
        }

        formData.append('data', JSON.stringify(tempObj));

        const user = await axios({
            method: 'PUT',
            url: `${URL_API}/users/${id}`,
            data: formData,
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });

        Swal.fire('Berhasil', 'Data Berhasil Diubah!', 'success');

        return user;
    } catch (err) {
        console.log(err);
        Swal.fire('Gagal', err.response.data.message, 'error');
        return err;
    }
};

const addUser = async (user) => {
    try {
        const {
            name,
            email,
            password,
            role,
            name_brand: nameBrand,
            total_employee: totalEmployees,
            start_operation: startOperation,
            legal_number,
            category
        } = user;

        let tempObj = {};

        if (role === 'buyer') {
            tempObj = {
                email,
                password,
                name,
                role
            };
        } else {
            tempObj = {
                email,
                password,
                name,
                role,
                legal_number,
                brand: {
                    name: nameBrand,
                    totalEmployees,
                    startOperation,
                    category
                }
            };
        }

        const result = await axios({
            method: 'POST',
            url: `${URL_API}/auth/register`,
            data: tempObj
        });

        Swal.fire('Success', 'Registrasi Berhasil', 'success');
        return result;
    } catch (err) {
        console.log(err);
        Swal.fire('Failed', 'Registrasi Gagal', 'error');
        return err;
    }
};

const login = async (user) => {
    try {
        const result = await axios({
            method: 'POST',
            url: `${URL_API}/auth/login`,
            data: user
        });
        return result;
    } catch (err) {
        Swal.fire('Login Gagal', 'Email/Password Anda salah!', 'error');
        return err.response;
    }
};

export { addUser, login, getUserAll, getUserById, updateUserById };
