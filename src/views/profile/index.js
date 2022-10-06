/* eslint-disable prettier/prettier */
/* eslint-disable react-hooks/exhaustive-deps */
// material-ui
import { Button, Avatar, Grid, FormControl, Input, InputLabel } from '@mui/material';
import { URL_API } from 'core/constant';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { getUserById, updateUserById } from 'services/user';

// project imports
import MainCard from 'ui-component/cards/MainCard';
import useProfile from 'hooks/useProfile';

// ==============================|| SAMPLE PAGE ||============================== //

const UserProfilePage = () => {
    const [profile] = useProfile();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: '',
        phoneNumber: ''
    });

    useEffect(() => {
        getUserById((result) => {
            setForm({ ...result.data });
        }, profile.id);
    }, []);

    const submitHandler = () => {
        updateUserById(form, profile.id).then(() => navigate('/'));
    };

    return (
        <MainCard title="Pengaturan Akun" justifyItems="center" alignItems="center" justifyContent="center">
            <Grid container justifyContent="center" spacing={2}>
                <Grid item xs={9} container direction="column" spacing={3}>
                    <Grid item>
                        <FormControl fullWidth>
                            <InputLabel>Nama</InputLabel>
                            <Input
                                aria-describedby="my-helper-text"
                                value={form.name}
                                required
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                            />
                        </FormControl>
                    </Grid>
                    <Grid item>
                        <FormControl fullWidth>
                            <InputLabel>Nomor Telepon</InputLabel>
                            <Input
                                type="phoneNumber"
                                aria-describedby="my-helper-text"
                                value={form.phoneNumber}
                                required
                                onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
                            />
                        </FormControl>
                    </Grid>
                </Grid>
                <Grid item xs={12} textAlign="center">
                    <Button variant="contained" sx={{ mr: 1 }} color="success" onClick={() => submitHandler()}>
                        Edit User
                    </Button>
                </Grid>
            </Grid>
        </MainCard>
    );
};

export default UserProfilePage;
