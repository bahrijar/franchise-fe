import axios from 'axios';
import Swal from 'sweetalert2';
import { URL_API } from '../core/constant';

const getWithdrawAll = async (table, cb) => {
    try {
        const withdraws = await axios({
            method: 'GET',
            url: `${URL_API}/withdraws?populate=User.Upload,Upload&page=${table.page}&pageSize=${table.limit}${table.sort}${table.search}${table.filterStatus}`
        });
        cb(withdraws.data);
    } catch (err) {
        throw new Error(err.message);
    }
};

const getWithdrawById = async (cb, id) => {
    try {
        const withdraw = await axios({
            method: 'GET',
            url: `${URL_API}/withdraws/${id}?populate=Upload`
        });
        return cb(withdraw.data);
    } catch (err) {
        return err;
    }
};

const updateWithdraw = async (values, token) => {
    try {
        const formData = new FormData();

        const { status, reason, image, id } = values;

        const tempObj = {
            status,
            reason
        };

        if (typeof image === 'object') {
            formData.append('image', image);
        }

        formData.append('data', JSON.stringify(tempObj));

        const withdraw = await axios({
            method: 'PUT',
            url: `${URL_API}/withdraws/${id}`,
            data: formData,
            headers: {
                'Content-Type': 'multipart/form-data',
                Authorization: `Bearer ${token}`
            }
        });

        Swal.fire('Berhasil', 'Status Penarikan Berhasil Diubah!', 'success');

        return withdraw;
    } catch (err) {
        console.log(err);
        Swal.fire('Gagal', err.response.data.message, 'error');
        return err;
    }
};

export { getWithdrawAll, getWithdrawById, updateWithdraw };
