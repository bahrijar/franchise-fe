// material-ui
import { Box, Grid, Button, TextField } from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// project imports
import { addProducts, getProducts } from '../../services/product';
import useProfile from 'hooks/useProfile';
import { getBrandById } from 'services/brand';
import { getUserById } from 'services/user';
import { URL_DOMAIN } from 'core/constant';

// ==============================|| SAMPLE PAGE ||============================== //

const AddProductsPage = () => {
    const navigation = useNavigate();

    const [profile] = useProfile();
    // const [isLoading, setLoading] = useState(true);
    // const [brandImg, setBrandImg] = useState([]);

    const [form, setForm] = useState({
        name: '',
        price: 0,
        description: '',
        UserId: profile.id,
        BrandId: '',
        image: ''
    });

    const getData = () => {
        getUserById(
            (result) => {
                setForm({
                    ...form,
                    BrandId: result.data.Brand.id
                });
            },
            profile.id,
            '?populate=Brand'
        );
    };

    useEffect(() => {
        getData();
    }, []);

    const submitHandler = async () => {
        const tambah = await addProducts(form);
        console.log(tambah);
        if (tambah.status === 200) {
            navigation('/app/products');
        }
    };

    return (
        <MainCard title="Tambah Product">
            <Box>
                <Grid container spacing={2} item xs={12}>
                    <Grid item xs={7}>
                        <span>Nama Produk</span>
                        <TextField
                            fullWidth
                            required
                            id="outlined-required"
                            size="small"
                            style={{ 'margin-top': '8px' }}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                        />
                    </Grid>
                    <Grid item xs={7}>
                        <span>Harga</span>
                        <TextField
                            fullWidth
                            required
                            id="outlined-required"
                            size="small"
                            style={{ 'margin-top': '8px' }}
                            onChange={(e) => setForm({ ...form, price: e.target.value })}
                        />
                    </Grid>
                    <Grid item xs={7}>
                        <span item xs={4}>
                            Gambar
                        </span>
                        <Button variant="contained" component="label" style={{ 'margin-left': '15px' }}>
                            Upload File
                            <input type="file" hidden onChange={(e) => setForm({ ...form, image: e.target.files[0] })} />
                        </Button>
                        <br />
                        <Grid item xs={6} mt={2}>
                            {form.image && <img src={URL.createObjectURL(form.image)} alt={form.name} width="300" loading="lazy" />}
                        </Grid>
                    </Grid>
                    <Grid item xs={7}>
                        <span>Deskripsi</span>
                        <br />
                        <TextField
                            style={{ marginTop: 8 }}
                            id="standard-multiline-static"
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                            multiline
                            rows={5}
                            placeholder="Masukkan deskripsi"
                            variant="filled"
                            fullWidth
                        />
                    </Grid>
                    <Grid item xs={7}>
                        <Button variant="contained" color="success" onClick={() => submitHandler()}>
                            Tambah
                        </Button>
                    </Grid>
                </Grid>
            </Box>
        </MainCard>
    );
};

export default AddProductsPage;
