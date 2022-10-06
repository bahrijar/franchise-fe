import axios from 'axios';
import Swal from 'sweetalert2';
import { URL_API } from '../core/constant';

const getBannerAll = async (table, cb) => {
    try {
        const banners = await axios({
            method: 'GET',
            url: `${URL_API}/banners?populate=Upload&page=${table.page}&pageSize=${table.limit}${table.sort}`
        });
        cb(banners.data);
    } catch (err) {
        console.log(err);
    }
};

const getBannerById = async (cb, id) => {
    try {
        const banner = await axios({
            method: 'GET',
            url: `${URL_API}/banners/${id}?populate=Upload`
        });
        return cb(banner);
    } catch (err) {
        return err;
    }
};

const createBanner = async (values, token) => {
    try {
        const formData = new FormData();

        const { title, startDate, endDate, image } = values;

        const tempObj = {
            title,
            startDate,
            endDate
        };

        if (typeof image === 'object') {
            formData.append('image', image);
        }

        formData.append('data', JSON.stringify(tempObj));

        const withdraw = await axios({
            method: 'POST',
            url: `${URL_API}/banners`,
            data: formData,
            headers: {
                'Content-Type': 'multipart/form-data',
                Authorization: `Bearer ${token}`
            }
        });

        Swal.fire('Berhasil', 'Banner Berhasil Ditambahkan!', 'success');

        return withdraw;
    } catch (err) {
        console.log(err);
        Swal.fire('Gagal', err.response.data.message, 'error');
        return err;
    }
};

const updateBanner = async (values, token) => {
    try {
        const formData = new FormData();

        const { title, startDate, endDate, image, oldImage, id } = values;

        const tempObj = {
            title,
            startDate,
            endDate
        };

        if (typeof image === 'object') {
            if (image.name !== oldImage.name) {
                formData.append('image', image);
            }
        }

        formData.append('data', JSON.stringify(tempObj));

        const withdraw = await axios({
            method: 'PUT',
            url: `${URL_API}/banners/${id}`,
            data: formData,
            headers: {
                'Content-Type': 'multipart/form-data',
                Authorization: `Bearer ${token}`
            }
        });

        Swal.fire('Berhasil', 'Banner Berhasil Diubah!', 'success');

        return withdraw;
    } catch (err) {
        console.log(err);
        Swal.fire('Gagal', err.response.data.message, 'error');
        return err;
    }
};

const removeBanner = async (id, getBanner) => {
    try {
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!'
        }).then(async (result) => {
            if (result.isConfirmed) {
                const res = await axios({
                    method: 'DELETE',
                    url: `${URL_API}/banners/${id}`
                });

                if (res.status === 200) {
                    await getBanner();
                }
                Swal.fire('Deleted!', 'Your Product has been deleted.', 'success');
            }
        });
    } catch (err) {
        console.log(err);
    }
};

export { getBannerAll, getBannerById, updateBanner, createBanner, removeBanner };
