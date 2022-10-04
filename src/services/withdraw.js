import axios from 'axios';
import Swal from 'sweetalert2';
import { URL_API } from '../core/constant';

const getWishlistAll = async (cb) => {
    try {
        const withdraws = await axios({
            method: 'GET',
            url: `${URL_API}/withdraws?populate=Upload`
        });
        cb(withdraws.data);
    } catch (err) {
        console.log(err);
    }
};

const getWishlistById = async (cb, id) => {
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

export { getWishlistAll, getWishlistById };
